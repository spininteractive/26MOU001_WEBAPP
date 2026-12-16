<script setup>
  import { useSIComputedGetterSetter } from '~/composables/use-s-i-computed-getter-setter.js'

  const props = defineProps({
    // Est-ce que le burger est ouvert ?
    isOpen: {
      type: Boolean,
      required: false,
      default: false,
    },
    // Couleur du menu burger
    backgroundColor: {
      type: String,
      required: false,
      default: 'black-900',
    },
  })

  const { isOpen } = toRefs(props)

  /**
   * Définit les évènements qu'émet le composant
   * @type {EmitFn<(string)[]>}
   */
  const emits = defineEmits(['open', 'close', 'toggle'])

  /**
   * Est-ce que le menu est ouvert ?
   * @private
   */
  const _isOpen = useSIComputedGetterSetter(isOpen)

  /**
   * Les classes du menu burger
   * @return {[]}
   */
  const classNames = computed(() => {
    return ['si-burger', { 'is-open': _isOpen.value }]
  })

  /**
   * Quand on click sur le menu burger
   */
  const onClick = () => {
    _isOpen.value = !_isOpen.value
  }

  // On watch la variable open
  watch(_isOpen, () => {
    const vars = { isOpen: _isOpen.value }
    // On emit un évènement toggle
    emits('toggle', vars)
    // On définit un nom d'évènement à envoyer
    const eventName = _isOpen.value ? 'open' : 'close'
    // On emit le bon évènement
    emits(eventName, vars)
  })
</script>

<template>
  <div :class="classNames">
    <div class="click-zone" @click="onClick" />
    <div class="icons">
      <span
        v-for="i in 3"
        :key="i"
        v-si-background-color="backgroundColor"
        class="icon"
      />
    </div>
  </div>
</template>

<style scoped lang="scss">
  .si-burger {
    display: flex;
    width: 1rem;
    min-width: 1rem;
    height: 1rem;
    cursor: pointer;
    box-sizing: border-box;
    position: relative;
    z-index: 101;
    .icons {
      display: flex;
      justify-content: center;
      flex-direction: column;
      width: 100%;
      height: 100%;
      position: relative;
      overflow: hidden;
      pointer-events: none;
      gap: 2px;
      .icon {
        display: flex;
        height: 2px;
        width: 100%;
        position: relative;
        transition: all 0.4s cubic-bezier(0.65, 0.005, 0.35, 0.995);
        &:first-of-type {
          @include parent-has-class('.is-open') {
            transform: translateY(calc(1rem / 4)) rotate(45deg);
          }
        }
        &:nth-of-type(2) {
          @include parent-has-class('.is-open') {
            transform: translate(-100%);
          }
        }
        &:last-of-type {
          @include parent-has-class('.is-open') {
            transform: translateY(-0.15rem) rotate(-45deg);
          }
        }
      }
    }
    .click-zone {
      position: absolute;
      width: 100%;
      height: 100%;
      background: transparent;
      z-index: 0;
      transform: scale(1.5);
      cursor: pointer;
    }
  }
</style>
