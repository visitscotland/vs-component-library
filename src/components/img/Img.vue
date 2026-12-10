<template>
    <BImg
        v-bind="$attrs"
        :src="src"
        :alt="alt"
        :fluid="fluid"
        :fluid-grow="fluidGrow"
        :loading="useLazyLoading ? 'lazy' : 'eager'"
        :style="imgStyle"
        class="vs-img low-res-img"
        :class="{
            'generic-lqip': useGenericLqip,
            'vs-img--auto-sized': useLazyLoading && !isSvg && autoSizesReady,
        }"
        :srcset="computedSrcSet"
        :low-res-image="resolvedLowResImage"
        :sizes="resolvedSizes"
        @load="onImageLoad"
    >
        <!-- @slot Default slot for image content -->
        <slot />
    </BImg>
</template>

<script>
import { BImg } from 'bootstrap-vue-next';
import srcSetMixin from '../../mixins/srcSetMixin';
import imgSizesMixin from '../../mixins/imgSizesMixin';

/**
 * A responsive image component that displays images efficiently
 * across devices while supporting accessibility,
 * responsive loading, and performance optimisation.
 *
 * @displayName Img
 */

export default {
    name: 'VsImg',
    status: 'prototype',
    release: '0.0.1',
    components: {
        BImg,
    },
    mixins: [
        srcSetMixin,
        imgSizesMixin,
    ],
    props: {
        /**
         * The source URL
         */
        src: {
            type: String,
            required: true,
        },

        /**
         * Provide low res image to be initially loaded
         */
        lowResImage: {
            type: String,
            default: null,
        },

        /**
         * The alt text for accessibility
         */
        alt: {
            type: String,
            default: '',
        },

        /**
         * If true makes the image responsive, scaling with the parent
         * up to a max of the native width of the image itself
         */
        fluid: {
            type: Boolean,
            default: false,
        },

        /**
         * If true makes the image responsive, scaling with the parent
         * beyond the native image width if necessary
         */
        fluidGrow: {
            type: Boolean,
            default: false,
        },
        /**
         * If true a generic LQIP is used for lazyloading, rather than the
         * provided xxs path to the image scaler. Used when the image scaler
         * is not functioning as desired for certain images.
         */
        useGenericLqip: {
            type: Boolean,
            default: false,
        },
        /**
         * If true switches on lazy loading for the image
        */
        useLazyLoading: {
            type: Boolean,
            default: true,
        },
    },
    data() {
        return {
            imageLoaded: false,
            naturalSize: null,
            autoSizesReady: false,
        };
    },
    computed: {
        /**
         * Resolve the low-quality placeholder image.
         * SVGs do not use LQIP.
         */
        resolvedLowResImage() {
            if (this.isSvg) {
                return null;
            }

            const lowResImage = typeof this.lowResImage === 'string'
                ? this.lowResImage.trim()
                : '';

            if (lowResImage) {
                return lowResImage;
            }
            return this.specificImgSize('xxs');
        },
        /**
         * Generate the sizes attribute for responsive raster images.
         * Lazy-loaded images use their rendered width where supported,
         * with the calculated grid sizes as a fallback.
         * Omitted for SVGs.
         */
        resolvedSizes() {
            if (this.isSvg) {
                return null;
            }

            return this.useLazyLoading && this.autoSizesReady
                ? `auto, ${this.computedSizes}` : this.computedSizes;
        },
        /**
         * Apply the LQIP background while the image loads.
         * Skipped for SVGs and generic placeholders.
         * This is removed once the image has loaded.
         */
        imgStyle() {
            const style = {
            };

            if (this.useLazyLoading && !this.isSvg && this.naturalSize) {
                style['--vs-img-natural-ratio'] = `${this.naturalSize.width} / ${this.naturalSize.height}`;
                style['--vs-img-natural-width'] = `${this.naturalSize.width}px`;
                style['--vs-img-natural-height'] = `${this.naturalSize.height}px`;
            }

            if (!this.useGenericLqip && !this.isSvg
                && this.resolvedLowResImage && !this.imageLoaded) {
                style.backgroundImage = `url(${this.resolvedLowResImage})`;
            }

            return Object.keys(style).length ? style : null;
        },
        /**
         * Determine whether the image source is an SVG.
         */
        isSvg() {
            if (typeof this.src !== 'string') {
                return false;
            }

            const source = this.src.trim();

            if (!source) {
                return false;
            }

            if (source.startsWith('data:image/svg+xml')) {
                return true;
            }

            try {
                const url = new URL(source);
                const pathname = url.pathname.toLowerCase();
                return pathname.endsWith('.svg');
            } catch {
                return source.toLowerCase().endsWith('.svg');
            }
        },
        /**
         * Generate a responsive srcset for raster images.
         * SVGs are served as a single scalable asset.
         */
        computedSrcSet() {
            if (this.isSvg) {
                return null;
            }

            if (this.$attrs.srcset) {
                return this.$attrs.srcset;
            }

            return this.fullSrcSet;
        },
    },
    watch: {
        src() {
            this.imageLoaded = false;
            this.naturalSize = null;
            this.autoSizesReady = false;
            this.$nextTick(this.prepareAutoSizes);
        },
    },
    mounted() {
        this.prepareAutoSizes();
    },
    methods: {
        prepareAutoSizes() {
            const image = this.$el;
            if (image.tagName !== 'IMG' || this.isSvg) return;

            // A CSS ratio gives lazy images a reliable box before they load.
            // Otherwise retain the existing sizes until intrinsic dimensions arrive.
            const ratio = window.getComputedStyle(image).aspectRatio;
            if (ratio && ratio !== 'auto') this.autoSizesReady = true;

            if (image.complete && image.naturalWidth) {
                this.onImageLoad({
                    target: image,
                });
            }
        },
        onImageLoad(event) {
            const image = event.target;
            this.imageLoaded = true;

            if (this.isSvg || !image.naturalWidth || !image.naturalHeight) return;

            // Keep the first intrinsic size: subsequent source selection must not
            // feed density-adjusted dimensions back into the image's layout.
            if (!this.naturalSize) {
                const box = image.getBoundingClientRect();
                const ratio = window.getComputedStyle(image).aspectRatio;
                // naturalWidth/naturalHeight round density-adjusted dimensions.
                // Before containment, the rendered box preserves fractional sizes
                // and the intrinsic ratio more accurately when no CSS ratio is set.
                const useRenderedRatio = (!ratio || ratio === 'auto') && box.width > 0 && box.height > 0;
                const width = useRenderedRatio
                    ? Math.max(image.naturalWidth, box.width) : image.naturalWidth;
                this.naturalSize = {
                    width,
                    height: useRenderedRatio ? width * box.height / box.width : image.naturalHeight,
                };
            }
            this.autoSizesReady = true;
        },
    },
};
</script>

<style lang="scss">
// Replace containment's placeholder with the image's own dimensions.
// Zero specificity lets explicit component ratios and fit styles take priority.
:where(.vs-img--auto-sized) {
    aspect-ratio: var(--vs-img-natural-ratio, auto);
    contain-intrinsic-size: var(--vs-img-natural-width, 300px) var(--vs-img-natural-height, 150px);
}

.vs-img {
    &.img-zoom-on-hover {
        transition: transform 0.3s ease-in-out;
    }

    &.low-res-img {
        background-repeat: no-repeat;
        background-size: cover;
        display: block;

        &.generic-lqip {
            background-image: url('@/assets/images/placeholders/generic-lqip.jpg');
        }
    }
}
</style>
