<template>
  <div class="field-tooltip-display" :class="{ 'has-tooltip': tooltipEnabled && tooltipContent }">
    <span class="value-text">{{ formattedValue }}</span>

    <v-menu
      v-if="tooltipEnabled && tooltipContent && showIcon"
      :show-arrow="true"
      :placement="tooltipPosition"
    >
      <template #activator="{ toggle }">
        <v-icon
          class="tooltip-icon"
          name="info"
          :style="{ color: iconColor }"
          small
          @click.stop="toggle"
          @mouseenter="toggle"
        />
      </template>
      <div class="tooltip-content">
        {{ tooltipContent }}
      </div>
    </v-menu>

    <v-menu
      v-else-if="tooltipEnabled && tooltipContent && !showIcon"
      :show-arrow="true"
      :placement="tooltipPosition"
    >
      <template #activator="{ toggle }">
        <span
          class="value-with-tooltip"
          @mouseenter="toggle"
          @mouseleave="toggle"
        >
          {{ formattedValue }}
        </span>
      </template>
      <div class="tooltip-content">
        {{ tooltipContent }}
      </div>
    </v-menu>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';

interface Props {
  value: any;
  tooltipEnabled?: boolean;
  tooltipText?: string;
  tooltipField?: string;
  tooltipPosition?: 'top' | 'bottom' | 'left' | 'right';
  showIcon?: boolean;
  iconColor?: string;
  item?: Record<string, any>;
}

const props = withDefaults(defineProps<Props>(), {
  tooltipEnabled: true,
  tooltipText: '',
  tooltipField: '',
  tooltipPosition: 'top',
  showIcon: true,
  iconColor: 'var(--theme--primary)',
});

const formattedValue = computed(() => {
  if (props.value === null || props.value === undefined) {
    return '--';
  }

  if (typeof props.value === 'boolean') {
    return props.value ? 'Sí' : 'No';
  }

  if (typeof props.value === 'object') {
    return JSON.stringify(props.value);
  }

  return String(props.value);
});

const tooltipContent = computed(() => {
  // Prioridad: texto estático > campo relacionado > valor actual
  if (props.tooltipText) {
    return props.tooltipText;
  }

  if (props.tooltipField && props.item && props.item[props.tooltipField]) {
    return String(props.item[props.tooltipField]);
  }

  return formattedValue.value;
});
</script>

<style scoped>
.field-tooltip-display {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  max-width: 100%;
}

.value-text {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.tooltip-icon {
  cursor: pointer;
  opacity: 0.7;
  transition: opacity 0.2s ease;
  flex-shrink: 0;
}

.tooltip-icon:hover {
  opacity: 1;
}

.tooltip-content {
  padding: 8px 12px;
  max-width: 300px;
  font-size: 13px;
  line-height: 1.4;
  word-wrap: break-word;
}

.value-with-tooltip {
  cursor: help;
  border-bottom: 1px dotted currentColor;
}

.has-tooltip .value-text {
  flex: 1;
  min-width: 0;
}
</style>
