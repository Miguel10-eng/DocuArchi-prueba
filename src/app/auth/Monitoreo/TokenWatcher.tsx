import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import AutenticacionContext from "../Estado/AutenticacionContext";
import {
  tokenExpirado,
  finalizarSesionYRedirigir,
} from "../Infraestructura/ManejadorJWT";
import { authConfig } from "../Configuracion/config";
import styles from "../../styles/AvisoToken.module.css";
import useRenovarToken from "../Hoks/useRenovarToken";
import { AppButton } from "../../../shared";

export default function TokenWatcher() {
  const { refrescarClaims } = useContext(AutenticacionContext);
  const { renovarToken } = useRenovarToken();
  const navigate = useNavigate();

  const [estado, setEstado] = useState<"idle" | "expirado" | "renovando">("idle");

  // 🔒 Bloquear scroll cuando el aviso está activo
  useEffect(() => {
    if (estado !== "idle") {
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [estado]);

  useEffect(() => {
    const interval = setInterval(async () => {
      if (!tokenExpirado()) return;

      // 🔴 Estrategia: redirigir
      if (authConfig.tokenStrategy === "redirect") {
        setEstado("expirado");
        // setTimeout(
        //   () => finalizarSesionYRedirigir(),
        //   authConfig.avisoDelayMs
        // );
        return;
      }

      // 🟡 Estrategia: renovar token
      if (authConfig.tokenStrategy === "renew") {
        setEstado("renovando");
        try {
          await renovarToken();
          refrescarClaims(); // 👈 sincroniza estado React
          setEstado("idle");
        } catch {
          finalizarSesionYRedirigir();
        }
      }
    }, authConfig.checkIntervalMs);

    return () => clearInterval(interval);
  }, [renovarToken, refrescarClaims]);

  // 🔕 No renderiza nada si está validando
  if (estado === "idle") return null;

  return (
    <div
      className={styles.overlay}
      role="dialog"
      aria-modal="true"
      onClick={(e) => e.stopPropagation()}
      onWheel={(e) => e.preventDefault()}
      onTouchMove={(e) => e.preventDefault()}
    >
      <div className={styles.contenedor}>
        <div className={styles.mensaje}>
          <span className={styles.icono}>⚠️</span>

          {estado === "expirado" && (
            <span>
              Tu sesión ha caducado. Serás redirigido al iniciar sesión.
            </span>
          )}

          {estado === "renovando" && (
            <span>Renovando sesión, por favor espera…</span>
          )}
        </div>

        <AppButton
          className={styles.botonLogin}
          onClick={() => navigate("/LoginPage")}
        >
          Iniciar sesión
        </AppButton>
      </div>
    </div>
  );
}



