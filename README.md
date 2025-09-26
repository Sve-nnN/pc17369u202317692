Su aliado, GreenTechHub (https://greentechhub.org/) desea fomentar el uso de tecnologías sostenibles
en el desarrollo de software, promoviendo su comunidad de innovación verde. Para ello, busca exponer
CodingResources, un RESTful API que brinda acceso a información sobre herramientas, frameworks y
recursos orientados a prácticas de desarrollo sostenible en ingeniería de software.
Para ello, le solicita elaborar una aplicación web que obtenga la información de los coding resources,
accediendo al endpoint:
URL:
https://api.sampleapis.com/codingresources/codingResources
Documentación: https://sampleapis.com/api-list/codingresources
Para el desarrollo web de lado web frontend, se ha seleccionado TypeScript como lenguaje de
programación y Angular como Frontend Framework.
Se le encarga el desarrollo de una aplicación web que implemente las siguientes características:
• La aplicación debe presentar en la parte superior un Toolbar, con el logo y el título
“GreenTechHub” en la parte izquierda, mientras que en la parte derecha presente toggle buttons
EN | ES para la selección de idioma de la interfaz de usuario.
• La aplicación debe presentar dentro de la vista principal, una vista con título “Coding Resources
Catalogue”, conteniendo un conjunto de cards que presenten la información de cada uno de los
code resource registrados. El logo asociado al website del resource debe aparecer en la parte
superior, el description como título, otra información del coding resource (los datos que ofrece el
API, descritos con labels cuando sea conveniente) debe aparecer como el contenido (aplicando 
Página 2 de 4
best practices para cards y organización de información según material design), mientras que en
la parte del footer del card debe aparecer, a la izquierda el elemento ‘Go To Website’ (lo cual
debe abrir en un nuevo tab el website del coding resource). A la derecha debe aparecer la opción
de ‘Share Resource’ para compartir el resource utilizando la capacidad de share del web
browser, o copiar al portapapeles el url si lo primero no es posible.
• La aplicación debe presentar en la parte inferior, una sección de footer con la información
“Copyright © 2025 GreenTechHub. All rights reserved.” en la primera línea. Además, debe incluir
en la segunda línea del footer la información “Developed by“ y los datos del Developer
(considérese a usted como autor, indicando código, nombre y apellido.)
• El equipo de IT de su cliente tomará en cuenta no sólo el cumplimiento de las características
funcionales, sino el diseño de interfaz de usuario, así como la estructura del proyecto, aplicación
de convenciones de nomenclatura de objetos de programación en inglés, convenciones de
nomenclatura de Angular, organización y eficiencia del código. Igualmente se tomará en cuenta
la aplicación de patrones de diseño. Se toma en cuenta accessibility (imágenes con texto
alternativo, uso de ARIA attributes) y usability.
Restricciones técnicas:
Nombre su proyecto como pc1nrcucode donde nrc es su número de NRC y code es su código de
estudiante en minúsculas (por ejemplo pc17327u202312188).
El equipo requiere que el desarrollo se realice con Angular Framework v20.3 o superior, la interfaz de
usuario esté basada en Angular Material, mientras que para la comunicación con el backend debe
apoyarse en HttpClient (incluido en @angular/common/http). Debe incluir ARIA atributes en las vistas. La
interfaz de usuario debe mostrar los textos en inglés por defecto. Debe utilizar @ngx-translate/core y
@ngx-translate/http-loader para la implementación de i18n. Debe utilizar Angular Signals para state
management. El proyecto de aplicación debe poder aperturarse sin problemas en JetBrains WebStorm.
La organización del proyecto debe ser domain-driven aplicando layered y component-based architecture,
object-oriented programming y design patterns, considerando los sub-dominios shared para elementos
genéricos y coding para componentes o elementos relacionados con los coding resources, como Coding
Resources Catalogue. Distribuya adecuadamente los elementos dentro de cada carpeta de sub-dominio,
considerando carpetas como domain, application, infrastructure, presentation, así como subniveles
adecuados en cada caso. Aplique buenas prácticas para nomenclatura lógica y física de clases y
componentes. Aplique patrones de diseño, incluyendo Entity, State Management, Request/Response,
Resource y Assembler. Comente los archivos de código fuente elaborados por usted aplicando TSDoc,
incluyendo a nivel de clases e interfaces summary con el propósito y author con su nombre y apellido, así
como documentación de métodos. Incluya en el archivo README.md, la información en inglés de la
aplicación, descripción y su información como autor. Empaquete su solución para el envío como un
archivo .zip (único formato válido), con nombre pc1nrcucode.zip donde nrc es su número de NRC y code
es su código de estudiante en minúsculas (por ejemplo pc17327u202312188).