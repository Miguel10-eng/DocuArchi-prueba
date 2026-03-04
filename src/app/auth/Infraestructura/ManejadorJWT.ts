import type RespuestaAutenticacion from "../../../modules/login/models/RespuestaAutenticacionDTO";
import type Claim from "../Dto/Claim";

const llaveToken = "token";
const llaveExpiracion = "token-expiracion";
const authdata="permisos";

export function usuarioEstaLogueado(){
    const claims = obtenerClaims();
    return claims.length > 0;
}

export function guardarTokenLocalStorage(autenticacion: RespuestaAutenticacion){
    localStorage.setItem(llaveToken, autenticacion.token); // 👈 corregido
    localStorage.setItem(llaveExpiracion, autenticacion.expiracion.toString());
    localStorage.setItem(authdata, autenticacion.usuario.permisos.toString());
    console.log(autenticacion);
}

export function logout(){
    localStorage.removeItem(llaveToken);
    localStorage.removeItem(llaveExpiracion);
    localStorage.removeItem(authdata);
    
}


const CLAIM_NAME = "perm";

export function obtenerClaims(): Claim[] {
  if (!sesionValida()) {
    logout();
    return [];
  }

  const rawAuth = localStorage.getItem(authdata); // 👈 ver nota abajo
  if (!rawAuth) {
    logout();
    return [];
  }

  try {
    //console.log(rawAuth);
    const permisosArray = rawAuth
  .split(",")
  .map(p => p.trim());
    return permisosArray.map((permiso) => ({
      nombre: CLAIM_NAME,
      valor: permiso,
    }));
    
  } catch (error) { 
    console.error("Error leyendo autenticación:", error);
    logout();
    return [];
  }
}

function sesionValida(): boolean {
  const token = localStorage.getItem(llaveToken);
  const expiracion = localStorage.getItem(llaveExpiracion);

  if (!token || !expiracion) {
    return false;
  }

  const expiracionFecha = new Date(expiracion);

  // Fecha inválida o token vencido
  if (
    Number.isNaN(expiracionFecha.getTime()) ||
    expiracionFecha.getTime() <= Date.now()
  ) {
    return false;
  }

  return true;
}


export function obtenerToken(){
    return localStorage.getItem(llaveToken);
}
export function tokenExpirado(): boolean {
  const token = localStorage.getItem(llaveToken);
  const expiracion = localStorage.getItem(llaveExpiracion);
   
  if (!token || !expiracion) {
       console.log(expiracion + "-" + Date() )
      return true;
  } 

  const expiracionFecha = new Date(expiracion);
  if (isNaN(expiracionFecha.getTime())) {
    console.log(expiracionFecha.getTime() + "nam" + Date() )
    return true;
  } 
   if (expiracionFecha <= new Date()) {
    console.log(expiracionFecha + "val" + Date() )
    return true;
   }
  //return expiracionFecha <= new Date();
  return false;
}
export function finalizarSesionYRedirigir() {
  logout();
  window.location.href = "/LoginPage";
}
