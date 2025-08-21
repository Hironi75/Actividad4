// db.ts
// Configuración de la conexión a PocketBase
import PocketBase from 'pocketbase';

// Cambia la IP por la de tu servidor PocketBase
const POCKETBASE_URL = 'http://192.168.1.6:8090';

const pb = new PocketBase(POCKETBASE_URL);

export default pb;
