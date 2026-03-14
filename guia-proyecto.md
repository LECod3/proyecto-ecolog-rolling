# Guía de Proyecto

Fase 1 (Análisis): 30 minutos sin escribir código. Diseñen su esquema y piensen cómo van a estructurar las carpetas. (No se permite usar IA en esta fase)

## Esquema: 
residueType: (String, obligatorio, Enum: Plastic, Glass, Metal, Paper, Organic, Hazardous).
weight: (Number, obligatorio, en kilogramos).
location: (String, obligatorio, ej: "Punto Verde Palermo").
collectorName: (String, obligatorio).
state: (String, por defecto active).
deletedAt: (Date, por defecto null).

## Estructura de carpetas: 

/src/models: Definición de esquemas.
/src/controllers: Lógica de control de peticiones.
/src/services: Lógica de negocio e interacción con la DB.
/src/routes: Definición de endpoints.
/src/middlewares: Validaciones y manejo de errores.
/src/config: Conexión a la base de datos.

Fase 2 (Configuración Entorno): Configurar el entorno, la base de datos (MongoDB Atlas) y las dependencias. (No se permite usar IA en esta fase)
modelos, conexion a la base de datos y rutas. probar y testear que todo funcione correctamente.

## Configuracion Entorno
Documentacion: 
- https://expressjs.com/ 
- https://mongoosejs.com/docs/guide.html 
- https://mongoosejs.com/docs/schematypes.html 
- https://mongoosejs.com/docs/queries.html

Fase 3 (Desarrollo Base): Implementar el CRUD y el manejo de errores centralizado. Se permite usar IA en esta fase solo para buscar librerías y entender conceptos, no para lógica del proyecto

