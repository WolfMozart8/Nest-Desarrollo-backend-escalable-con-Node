### 61. Crear servicio SEED para cargar datos
- Se creará un seeder para poblar las "base de datos" para hacer pruebas
- se crea todo lo relacionado con seed usando el comando `nest g res`, y se eliminan y modifican todos los archivos o metodos innecesarios

### 63. Inyectar servicios en otros servicios
- Para usar un service dentro de otro service y están en diferentes módulos, se necesita exportar el service en el modulo del metodo que se quiere usar e importar el MODULE donde está exportado el service, esto en el seed
