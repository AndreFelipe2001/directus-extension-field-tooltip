import { defineDisplay } from '@directus/extensions-sdk';
import DisplayComponent from './display.vue';

export default defineDisplay({
  id: 'field-tooltip',
  name: 'Campo con Tooltip',
  description: 'Muestra el valor del campo con un tooltip personalizable',
  icon: 'info',
  component: DisplayComponent,
  options: [
    {
      field: 'tooltipEnabled',
      name: 'Habilitar Tooltip',
      type: 'boolean',
      meta: {
        interface: 'boolean',
        width: 'half',
      },
      schema: {
        default_value: true,
      },
    },
    {
      field: 'tooltipText',
      name: 'Texto del Tooltip',
      type: 'string',
      meta: {
        interface: 'input',
        width: 'full',
        note: 'Texto estático del tooltip. Deja vacío para usar el valor del campo.',
      },
    },
    {
      field: 'tooltipField',
      name: 'Campo para Tooltip',
      type: 'string',
      meta: {
        interface: 'system-field',
        width: 'half',
        note: 'Selecciona otro campo cuyo valor se usará como tooltip.',
      },
    },
    {
      field: 'tooltipPosition',
      name: 'Posición del Tooltip',
      type: 'string',
      meta: {
        interface: 'select-dropdown',
        width: 'half',
        options: {
          choices: [
            { text: 'Arriba', value: 'top' },
            { text: 'Abajo', value: 'bottom' },
            { text: 'Izquierda', value: 'left' },
            { text: 'Derecha', value: 'right' },
          ],
        },
      },
      schema: {
        default_value: 'top',
      },
    },
    {
      field: 'showIcon',
      name: 'Mostrar Icono de Info',
      type: 'boolean',
      meta: {
        interface: 'boolean',
        width: 'half',
        note: 'Muestra un icono de información junto al valor.',
      },
      schema: {
        default_value: true,
      },
    },
    {
      field: 'iconColor',
      name: 'Color del Icono',
      type: 'string',
      meta: {
        interface: 'select-color',
        width: 'half',
      },
      schema: {
        default_value: 'var(--theme--primary)',
      },
    },
  ],
  types: ['string', 'text', 'integer', 'float', 'decimal', 'boolean', 'json', 'uuid'],
});
