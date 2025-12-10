**User Manager Application (CRUD con Angular y Axios)**

Este documento describe la aplicación desarrollada en Angular que implementa las cuatro operaciones fundamentales de gestión de datos: Crear, Leer, Actualizar y Eliminar (CRUD).
La aplicación utiliza Axios como cliente HTTP para gestionar las peticiones asíncronas hacia una API REST pública.

El proyecto está configurado bajo el esquema de Componentes Standalone (Angular 16+) y utiliza JSONPlaceholder como API de prueba.



**Requisitos del Sistema**

Para ejecutar esta aplicación se necesita:

Node.js versión 18 o superior

Angular CLI versión 16 o superior

**Instalación y Configuración**

Sigue estos pasos en tu terminal para preparar y ejecutar el entorno de desarrollo:

1. Instalación de Dependencias

Navega al directorio raíz del proyecto (user-manager-app) e instala las dependencias, incluyendo Axios:

npm install

2. Ejecución de la Aplicación

Inicia el servidor de desarrollo.
El flag -o abrirá automáticamente la app en el navegador:

ng serve -o

**Uso y Funcionalidad**

La aplicación estará accesible en:

 http://localhost:4200

1. Acceso a Datos (READ)

La aplicación realiza automáticamente una solicitud GET a:

https://jsonplaceholder.typicode.com/users


Esto permite poblar la tabla principal con los datos iniciales.

2. Operaciones CRUD

La tabla y el formulario permiten ejecutar las siguientes operaciones:

Operación	Método HTTP	Interfaz	Descripción
CREATE	POST	Formulario	Envía un nuevo registro a la API
UPDATE	PUT	Formulario	Modifica un registro existente (botón "Editar")
DELETE	DELETE	Botón en la fila	Elimina un registro de la simulación



**Importante: Naturaleza de la API (Simulación)**

JSONPlaceholder es una Mock API, diseñada para pruebas.
Por lo tanto:

Los datos no son persistentes

Las operaciones POST, PUT y DELETE se simulan, pero no modifican el servidor real

Aunque devuelven éxito, los cambios no se guardan permanentemente

Al recargar la lista, la aplicación volverá a mostrar los datos originales.

Este comportamiento es normal y confirma que:

La lógica del cliente HTTP funciona correctamente

La interfaz reacciona a las operaciones CRUD implementadas