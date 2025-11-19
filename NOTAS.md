### 45 - interfaces y UUID
- Se tuvo que instalar uuid@8 y @types/uuid@8 en vez de uuid para evitar problemas de commonjs

### 46 - Pipe: ParseUUIDPipe
- Los pipes se pueden instanciar para usar opciones adicionales, por ejemplo: se puede user `new ParseUUIDPipe({ version: 4 })`

### 47 - DTO: Data Transfer Object
- Se recomienda que los DTO sean siempre clases y no interfaces
- Se recomienda que los DTO siempre tengan atributos como readonly

### 49 - Pipes Globales - A nivel de Aplicación
- Se mueve `ValidationPipe` desde metodo POST al controller, para después moverlo al `main.ts` y dejarlo de forma global

### 51. Actualizar un carro
- Se crea `index.ts` en el directorio **dto** para manejar todas las importaciones desde el directorio en vez de cada archivo individual
