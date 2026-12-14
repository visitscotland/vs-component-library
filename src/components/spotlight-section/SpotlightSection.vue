<template>
    <div
        :class="spotlightSectionClasses"
        :style="backgroundImageSrc ? { backgroundImage: `url(${backgroundImageSrc})` } : {}"
        data-test="vs-spotlight-section"
    >
        <div class="vs-spotlight-section__content-overlay">
            <div class="row w-100 m-0">
                <div class="col-12 col-sm-7 col-md-8 col-lg-7 col-xl-6 align-self-end p-0">
                    <VsHeading
                        class="vs-spotlight-section__heading"
                        level="2"
                        no-margins
                        heading-style="heading-xs"
                    >
                        {{ heading }}
                    </VsHeading>
                    <VsBody
                        v-if="description"
                        class="vs-spotlight-section__description"
                        no-margins
                    >
                        <p>
                            {{ description }}
                        </p>
                    </VsBody>
                    <!-- Standard variant CTA: shown only when compact is false -->
                    <VsButton
                        v-if="!compact"
                        class="vs-spotlight-section__cta-button"
                        :href="ctaLink"
                        size="sm"
                        variant="secondary"
                    >
                        {{ ctaText }}
                    </VsButton>
                </div>

                <div
                    v-if="compact"
                    class="col-12 col-sm-5 col-md-4
                        col-lg-5 col-xl-6 align-self-sm-end 
						text-sm-end p-0"
                >
                    <!-- Compact variant CTA: shown only when compact is true-->
                    <VsButton
                        class="vs-spotlight-section__cta-button"
                        :href="ctaLink"
                        size="sm"
                        variant="secondary"
                    >
                        {{ ctaText }}
                    </VsButton>
                </div>
            </div>
        </div>

        <template
            v-if="$slots['vs-spotlight-section-media']
                && $slots['vs-spotlight-section-media']()"
        >
            <div class="vs-spotlight-section__media">
                <slot name="vs-spotlight-section-media" />
            </div>
        </template>

        <template
            v-if="$slots['vs-spotlight-section-overlay-controls']
                && $slots['vs-spotlight-section-overlay-controls']()"
        >
            <div class="vs-spotlight-section__overlay-controls">
                <slot name="vs-spotlight-section-overlay-controls" />
            </div>
        </template>

        <div class="vs-spotlight-section__gradient-overlay" />
    </div>
</template>

<script>
import VsHeading from '@/components/heading/Heading.vue';
import VsBody from '@/components/body/Body.vue';
import VsButton from '@/components/button/Button.vue';
import srcSetMixin from '@/mixins/srcSetMixin';

/**
 * Component for the spotlight section.
 * Both standard and compact layouts support CTAs with different placements:
 * - Standard: CTA appears below content in the main column
 * - Compact: CTA appears in a separate right-aligned column
 *
 * @displayName Spotlight Section
 */

export default {
    name: 'VsSpotlightSection',
    status: 'prototype',
    release: '0.0.1',
    components: {
        VsHeading,
        VsBody,
        VsButton,
    },
    mixins: [srcSetMixin],
    props: {
        /**
         * The text for the heading
         */
        heading: {
            type: String,
            required: true,
        },
        /**
         * The text for the summary
         */
        description: {
            type: String,
            default: '',
        },
        /**
         * The CTA link to navigate to
         */
        ctaLink: {
            type: String,
            required: true,
        },
        /**
         * The CTA text for the link
         */
        ctaText: {
            type: String,
            required: true,
        },
        /**
         * The image src url to display
         */
        imageSrc: {
            type: String,
            default: '',
        },
        /**
         * The compact variant reduces the size of the section
         */
        compact: {
            type: Boolean,
            default: false,
        },
    },
    computed: {
        backgroundImageSrc() {
            const [source, fragment] = this.imageSrc.split('#');
            const path = source.split('?')[0].trim().toLowerCase();
            if (path.endsWith('.svg') || this.imageSrc.trim().startsWith('data:image/svg+xml')) {
                return this.imageSrc;
            }

            const query = source.split('?')[1];
            if (new URLSearchParams(query).has('size')) {
                return this.imageSrc;
            }

            const resized = this.specificImgSize('lg', source);
            return fragment === undefined ? resized : `${resized}#${fragment}`;
        },
        spotlightSectionClasses() {
            return {
                'vs-spotlight-section': true,
                'vs-spotlight-section--compact': this.compact,
                'vs-spotlight-section--standard': !this.compact,
                'vs-spotlight-section--no-image': !this.imageSrc,
            };
        },
    },
};
</script>

<style lang="scss">
    .vs-spotlight-section {
        position: relative;
        background-color: $vs-color-background-information;
        color: $vs-color-text-inverse;
        border-radius: $vs-radius-medium;
        overflow: hidden;
        background-size: cover;
        background-position: center;

        .vs-spotlight-section__media {
            position: absolute;
            inset: 0;
            z-index: 0;
        }

        &__gradient-overlay {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            transition: opacity 1s;
            background:
                    linear-gradient(0deg, rgba(0, 0, 0, 0.3) 0%, rgba(0, 0, 0, 0.3) 100%),
                    linear-gradient(270deg, rgba(0, 0, 0, 0) 30.29%, rgba(0, 0, 0, 0.5) 75%);
            pointer-events: none;

            @include media-breakpoint-up(lg) {
                background: linear-gradient(
                    270deg,rgba(0, 0, 0, 0) 30.29%,rgba(0, 0, 0, 0.5) 75%
                );
            }
        }

        &__overlay-controls {
            position: absolute;
            top: 0;
            right: 0;
            z-index: 10;
            pointer-events: none;
            padding: $vs-spacer-125;

            > * {
                pointer-events: auto;
            }
        }

        &__content-overlay {
            position: relative;
            z-index: 1;
            display: grid;
            place-items: end;
            border-radius: $vs-radius-medium;
            padding: $vs-spacer-175 $vs-spacer-125;

            @include media-breakpoint-up(sm) {
                padding: $vs-spacer-250 $vs-spacer-250;
            }
        }

        &__description {
            display: none;
        }

        &__heading {
            text-wrap: balance;
            margin-bottom: $vs-spacer-150;

            @include media-breakpoint-up(sm) {
                @include heading-style(heading-m, false);
            }

            @include media-breakpoint-up(md) {
                padding-right: $vs-spacer-300;
                @include heading-style(heading-l, false);
            }

            @include media-breakpoint-up(lg) {
                padding-right: $vs-spacer-700;
            }

            @include media-breakpoint-up(xl) {
                @include heading-style(heading-xl, false);
            }
        }

        &--standard {
            min-height: 360px;
            height: auto;

            @include media-breakpoint-up(md) {
                min-height: 500px;
            }

            .vs-spotlight-section__content-overlay {
                min-height: 360px;

                @include media-breakpoint-up(md) {
                    min-height: 500px;
                    padding: $vs-spacer-400 $vs-spacer-300;
                }
            }

            .vs-spotlight-section__heading {
                @include media-breakpoint-up(sm) {
                    margin-bottom: $vs-spacer-150;
                }
            }

            .vs-spotlight-section__description {
                @include media-breakpoint-up(md) {
                    margin-bottom: $vs-spacer-250;
                    display: block;
                }
                @include media-breakpoint-up(xl) {
                    margin-bottom: $vs-spacer-300;
                }
            }
        }

        &--compact {
            min-height: 170px;
            height: auto;

            @include media-breakpoint-up(lg) {
                min-height: 276px;
            }

            @include media-breakpoint-up(xl) {
                min-height: 293px;
            }

            .vs-spotlight-section__content-overlay {
                min-height: 170px;

                @include media-breakpoint-up(lg) {
                    min-height: 276px;
                    padding: $vs-spacer-400 $vs-spacer-300;
                }

                @include media-breakpoint-up(xl) {
                    min-height: 293px;
                }
            }

            .vs-spotlight-section__heading {
                @include media-breakpoint-up(sm) {
                    margin-bottom: 0;
                }
                @include media-breakpoint-up(lg) {
                    margin-bottom: $vs-spacer-150;
                }
            }

            .vs-spotlight-section__description {
                margin-bottom: 0;

                @include media-breakpoint-up(lg) {
                    display: block;
                }
            }
        }

        &--no-image {
            color: $vs-color-text-primary;

            .vs-spotlight-section__gradient-overlay {
                display: none;
            }
        }
    }
</style>
