//mypreset.ts
import { definePreset } from '@primeng/themes';
import Aura from '@primeng/themes/aura';

const MyPreset = definePreset(Aura, {
    semantic: {
        primary: {
            50: '{blue.50}',
            100: '{blue.100}',
            200: '{blue.200}',
            300: '{blue.300}',
            400: '{blue.400}',
            500: '{blue.500}',
            600: '{blue.600}',
            700: '{blue.700}',
            800: '{blue.800}',
            900: '{blue.900}',
            950: '{blue.950}'
        }
    },
    components: {
        menu: {
            background: '#1A6EF4',
            colorScheme: {
                light: {
                    root: {
                        background: '#1A6EF4',
                    },
                    submenu: {
                        label: {
                            color: '{primary.50}'
                        }
                    },
                    item: {
                        color: '{primary.50}'
                    }
                }
            }
        },
        accordion: {
            colorScheme: {
                light: {
                    header: {
                        background: '#1A6EF4',
                        borderColor: 'rgba(255, 255, 255, 0.2)',
                        color: '{primary.50}',
                        hoverBackground: '{primary.600}',
                        hoverColor: '{primary.50}',
                        activeBackground: '#1A6EF4',
                        activeColor: '{primary.50}',
                        activeBorderColor: 'rgba(255, 255, 255, 0.2)',
                        activeHoverBackground: '{primary.600}',
                        focusRing: {
                            color: '#1A6EF4',
                            shadow: '0 0 0 0.2rem rgba(26, 110, 244, 0.2)'
                        }
                    },
                    content: {
                        background: '#1A6EF4',
                        borderColor: 'rgba(255, 255, 255, 0.2)',
                        color: '{primary.50}',
                        padding: '0'
                    },
                    toggleIcon: {
                        color: '{primary.50}',
                        hoverColor: '{primary.50}',
                        activeColor: '{primary.50}'
                    }
                }
            }
        },
        stepper: {
            steppanels : {
                padding: '0'
            }
        },
        inputgroup: {
            addon: {
                color: 'black'
            }
        }
    }
});

export default MyPreset;