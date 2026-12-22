import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import dotenv from 'dotenv';

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Naver OAuth Auth URL Endpoint
  app.get('/api/auth/naver/url', (req, res) => {
    const clientId = process.env.NAVER_CLIENT_ID;
    const appUrl = process.env.APP_URL || req.headers.origin || 'http://localhost:3000';
    const redirectUri = `${appUrl.replace(/\/$/, '')}/api/auth/naver/callback`;
    const state = Math.random().toString(36).substring(7);

    if (!clientId) {
      return res.json({ 
        configured: false, 
        message: 'NAVER_CLIENT_ID가 환경변수에 설정되지 않았습니다. 테스트용 네이버 로그인이 동작합니다.' 
      });
    }

    const naverAuthUrl = `https://nid.naver.com/oauth2.0/authorize?response_type=code&client_id=${clientId}&redirect_uri=${encodeURIComponent(redirectUri)}&state=${state}`;
    res.json({ configured: true, url: naverAuthUrl });
  });

  // Naver OAuth Callback Endpoint
  app.get(['/api/auth/naver/callback', '/api/auth/naver/callback/'], async (req, res) => {
    const { code, state, error, error_description } = req.query;

    if (error || !code) {
      return res.send(`
        <html>
          <body style="background:#0B1016; color:#f5f2ed; font-family:sans-serif; text-align:center; padding:40px;">
            <script>
              if (window.opener) {
                window.opener.postMessage({ type: 'NAVER_AUTH_ERROR', error: '${error_description || '로그인이 취소되었습니다.'}' }, '*');
                window.close();
              }
            </script>
            <h3>네이버 로그인 처리 중 오류가 발생했습니다.</h3>
            <p style="color:#aaa;">이 창은 잠시 후 자동으로 닫힙니다.</p>
          </body>
        </html>
      `);
    }

    const clientId = process.env.NAVER_CLIENT_ID;
    const clientSecret = process.env.NAVER_CLIENT_SECRET;

    try {
      // 1. Get Access Token from Naver
      const tokenUrl = `https://nid.naver.com/oauth2.0/token?grant_type=authorization_code&client_id=${clientId}&client_secret=${clientSecret}&code=${code}&state=${state}`;
      const tokenRes = await fetch(tokenUrl);
      const tokenData = await tokenRes.json();

      if (!tokenData.access_token) {
        throw new Error(tokenData.error_description || '토큰 발급에 실패했습니다.');
      }

      // 2. Fetch Naver User Profile
      const profileRes = await fetch('https://openapi.naver.com/v1/nid/me', {
        headers: {
          Authorization: `Bearer ${tokenData.access_token}`,
        },
      });
      const profileData = await profileRes.json();

      if (profileData.resultcode !== '00') {
        throw new Error(profileData.message || '네이버 회원 프로필 조회에 실패했습니다.');
      }

      const naverUser = {
        uid: `naver_${profileData.response.id}`,
        providerId: 'naver.com',
        displayName: profileData.response.name || profileData.response.nickname || '네이버 회원',
        email: profileData.response.email || `${profileData.response.id}@naver.com`,
        photoURL: profileData.response.profile_image || null,
        phoneNumber: profileData.response.mobile || null,
      };

      // Send user data back to main window via postMessage
      res.send(`
        <html>
          <body style="background:#0B1016; color:#f5f2ed; font-family:sans-serif; text-align:center; padding:40px;">
            <script>
              if (window.opener) {
                window.opener.postMessage({ 
                  type: 'NAVER_AUTH_SUCCESS', 
                  user: ${JSON.stringify(naverUser)} 
                }, '*');
                window.close();
              } else {
                window.location.href = '/';
              }
            </script>
            <h3>네이버 인증이 성공적으로 완료되었습니다!</h3>
            <p style="color:#03C75A;">잠시 후 창이 자동으로 닫힙니다.</p>
          </body>
        </html>
      `);
    } catch (err: any) {
      console.error('Naver OAuth Callback Error:', err);
      res.send(`
        <html>
          <body style="background:#0B1016; color:#f5f2ed; font-family:sans-serif; text-align:center; padding:40px;">
            <script>
              if (window.opener) {
                window.opener.postMessage({ 
                  type: 'NAVER_AUTH_ERROR', 
                  error: ${JSON.stringify(err?.message || '네이버 인증 처리 실패')} 
                }, '*');
                window.close();
              }
            </script>
            <h3>네이버 인증 실패</h3>
            <p style="color:#ef4444;">${err?.message || '알 수 없는 오류가 발생했습니다.'}</p>
          </body>
        </html>
      `);
    }
  });

  // Health check endpoint
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', authProviders: ['Google', 'Naver'] });
  });

  // Vite Middleware for development / Static served for production
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
