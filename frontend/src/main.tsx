import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { AuthProvider } from "react-oidc-context";
import { cognitoAuthConfig } from "./auth/authConfig.ts"

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AuthProvider
     {...cognitoAuthConfig}
      onSigninCallback={(user) => { console.log("ログイン完了", user);}}
      onSignoutCallback={() => { console.log("ログアウト完了");}}>
      <App />
    </AuthProvider>
  </StrictMode>
)
