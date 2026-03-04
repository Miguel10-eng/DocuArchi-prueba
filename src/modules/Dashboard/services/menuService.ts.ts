// import type { ApiResponse } from "../../../api/ApiResponse";
// import clienteApi from "../../../api/Clienteaxios";
// import type { RawMenuItem } from "../types/menu";
// //import menuFallback from "../utils/menuFallback";

// export async function setMenuItems(
//   data: object
// ): Promise<RawMenuItem[]> {
//   const response = await clienteApi.post<ApiResponse<RawMenuItem[]>>(
//     "/api/Menu/inicioMenu",
//     data
//   );

//   if (!response.data.success) {
//     throw response;
//   }

//   return response.data.data;
// }



// PRUEBA LOCAL
import type { RawMenuItem } from "../types/menu";
import menuFallback from "../utils/menuFallback";

/**
 * Carga los ítems del menú desde el fallback local.
 * No realiza llamadas a la API.
 */
export async function setMenuItems(
  _data?: object
): Promise<RawMenuItem[]> {
  return Promise.resolve(menuFallback);
}

