<template>
    <figure
        class="vs-image-with-caption"
        data-test="vs-image-with-caption"
        :class="imageWithCaptionClasses"
    >
        <div
            class="vs-image-with-caption__image-wrapper"
            :class="mobileOverlap ? 'vs-image-with-caption--overlapped' : ''"
        >
            <!-- @slot Default slot for image -->
            <slot>
                <VsImg
                    v-if="imageSrc"
                    :src="imageSrc"
                    :alt="altText"
                    :use-lazy-loading="useLazyLoading"
                />
            </slot>

            <VsToggleButton
                :img-src="imageSrc"
                :toggle-id="uniqueCaptionId"
                @toggle-action="toggleCaption"
                v-if="showToggle"
            >
                <span class="visually-hidden">
                    {{ toggleButtonText }}
                </span>
                <template #toggle-icon>
                    <!-- @slot Slot for custom image to be used for toggle icon
                        eg. social media images -->
                    <slot name="toggle-icon" />
                </template>
            </VsToggleButton>
        </div>

        <figcaption class="vs-image-with-caption__captions">
            <div
                class="vs-image-with-caption__video-caption-wrapper"
                :class="isHeroImage ? 'container-lg' : ''"
                v-if="isVideo"
            >
                <VsVideoCaption
                    :video-btn-text="playButtonText"
                    :with-toggle-btn="showToggle"
                    @toggle-action="toggleCaption"
                    :video-id="videoId"
                    :cookie-link-text="cookieLinkText"
                    :error-message="errorMessage"
                    :variant="smallPlayButton ? 'narrow' : 'wide'"
                >
                    <!-- @slot Slot for the video title text -->
                    <template #video-title>
                        <slot name="video-title" />
                    </template>
                </VsVideoCaption>
            </div>

            <div
                class="vs-image-with-caption__caption-wrapper"
                :class="captionWrapperClasses"
                :id="uniqueCaptionId"
            >
                <!-- @slot Slot for image caption component -->
                <slot name="img-caption" />
            </div>
        </figcaption>
    </figure>
</template>

<script>

import VsImg from '@/components/img/Img.vue';
import VsToggleButton from '@/components/toggle-button/ToggleButton.vue';
import VsVideoCaption from '@/components/video-caption/VideoCaption.vue';

import verifyCookiesMixin from '../../mixins/verifyCookiesMixin';
import requiredCookiesData from '../../utils/required-cookies-data';

const cookieValues = requiredCookiesData.youtube;

/**
 * @deprecated Use new Media with caption pattern instead. This component will be removed in a 
 * future release. @see https://visitscotland.atlassian.net/wiki/spaces/DE/pages/1315504130/Image+with+Caption+deprecated
 *
 * Image with toggle to open a caption and image location map
 *
 * @displayName Image With Caption
 */
export default {
    name: 'VsImageWithCaption',
    status: 'deprecated',
    release: '0.0.1',
    components: {
        VsImg,
        VsToggleButton,
        VsVideoCaption,
    },
    mixins: [
        verifyCookiesMixin,
    ],
    provide() {
        return {
            noJsMessage: this.noJsMessage,
            errorMessage: this.errorMessage,
            noCookiesMessage: this.noCookiesMessage,
            cookieLinkText: this.cookieLinkText,
        };
    },
    props: {
        /**
         * The image alt text for screen readers
         */
        altText: {
            type: String,
            default: '',
        },

        /**
         * Chooses to show caption open by default or not: used when images are smaller than 300px
         */
        closedDefaultCaption: {
            type: Boolean,
            default: false,
        },

        /**
         * The source URL for the image
         */
        imageSrc: {
            type: String,
            default: '',
        },

        /**
         * Option for a large Hero image at top of a page
         */
        isHeroImage: {
            type: Boolean,
            default: false,
        },

        /**
         * Option for a video to open in a modal
         */
        isVideo: {
            type: Boolean,
            default: false,
        },

        /**
         * Option if the mobile view is overlapped at the bottom
        */
        mobileOverlap: {
            type: Boolean,
            default: false,
        },

        /**
         * The screenreader text for the toggle button
         */
        toggleButtonText: {
            type: String,
            default: '',
        },

        /**
         * The text for the video play button
         */
        playButtonText: {
            type: String,
            default: '',
        },

        /**
         * The YouTube video ID
         */
        videoId: {
            type: String,
            default: '',
        },
        /**
         * Set to true if component displays a video and is in a narrow container, adjusts
         * the layout of the play button
        */
        smallPlayButton: {
            type: Boolean,
            default: false,
        },
        /**
        * A message explaining why the component has been disabled with disabled cookies, is
        * provided for descendent components to inject
        */
        noCookiesMessage: {
            type: String,
            default: '',
        },
        /**
        * Text used for the link which opens the cookie preference centre, is
        * provided for descendent components to inject
        */
        cookieLinkText: {
            type: String,
            default: '',
        },
        /**
        * A message explaining why the component has been disabled when js is disabled,
        * is provided for descendent components to inject
        */
        noJsMessage: {
            type: String,
            default: '',
        },
        /*
         * If true switches on lazy loading for the image
        */
        useLazyLoading: {
            type: Boolean,
            default: true,
        },
        /**
         * Message to show when there's an error with a third party
        */
        errorMessage: {
            type: String,
            default: '',
        },
        /**
         * whether or not to show toggle button
         */
        showToggle: {
            type: Boolean,
            default: true,
        },
    },
    data() {
        return {
            showCaption: false,
            uniqueCaptionId: '',
            requiredCookies: cookieValues,
        };
    },
    computed: {
        // Check if the image is an SVG.
        isSvg() {
            return this.imageSrc.endsWith('.svg');
        },
        imageWithCaptionClasses() {
            return {
                'vs-image-with-caption--closed-default': this.closedDefaultCaption,
                'vs-image-with-caption--hero': this.isHeroImage,
                'vs-image-with-caption--show-caption': !this.cookiesAllowed && this.cookiesLoaded,
                'vs-image-with-caption--video': this.isVideo,
                'vs-image-with-caption--svg': this.isSvg,
            };
        },
        captionWrapperClasses() {
            return {
                'd-block': this.showCaption && !this.isHeroImage,
                'd-flex': (this.showCaption && this.isHeroImage)
                    || (this.showCaption && this.isVideo),
                container: this.isHeroImage,
            };
        },
    },
    mounted() {
        this.uniqueCaptionId = this._uid;
    },
    methods: {
        toggleCaption() {
            this.showCaption = !this.showCaption;
        },
    },
};
</script>

<style lang="scss">
    .vs-image-with-caption {
        position: relative;
        margin-bottom: $vs-spacer-100;

        &__image-wrapper {
            position: relative;
            aspect-ratio: 3/2;

            @supports not (aspect-ratio: 3/2) {
                padding-bottom: 66.6%;
            }

            img {
                width: 100%;
                height: 100%;
                // Auto-sized lazy images must use the wrapper's ratio rather than
                // the browser's contained intrinsic placeholder dimensions.
                aspect-ratio: inherit;
                object-fit: cover;
                align-self: flex-start;
                flex-shrink: 0; // IE11 fix, prevents image vertical stretching
            }

            .vs-toggle-btn {
                position: absolute;
                bottom: $vs-spacer-050;
                right: $vs-spacer-050;

                @include media-breakpoint-down(sm) {
                    .fa-icon-colours--white {
                        --fa-primary-color: #{$vs-color-icon-primary};
                        --fa-secondary-color: #{$vs-color-icon-inverse};
                    }
                }

                @include media-breakpoint-up(sm) {
                    .vs-image-with-caption--closed-default & {
                        display: block;

                        .fa-icon-colours--white {
                            --fa-primary-color: #{$vs-color-icon-primary};
                            --fa-secondary-color: #{$vs-color-icon-inverse};
                        }
                    }
                }

                @include media-breakpoint-up(sm) {
                    display: none;
                }
            }
        }

        &__caption-wrapper {
            display: none;
            padding: 0;

            .vs-caption{
                &--large {
                    position: absolute;
                    bottom: -48px;
                    right: 0;
                    z-index: 2;
                }

                @include media-breakpoint-down(sm) {
                    &--large,
                    &--fullwidth {
                        position: absolute;
                        top: 0;
                        width: 100%;
                        height: 100%;
                        display: flex;
                        text-align: center;
                    }
                }
            }

            @include media-breakpoint-up(sm) {
                display: block;

                .vs-image-with-caption--closed-default & {
                    display: none;

                    .vs-caption--fullwidth {
                        display: flex;
                        position: absolute;
                        top: 0;
                        height: 100%;
                        text-align: center;
                    }
                }
            }
        }

        &--fullwidth {
            @include media-breakpoint-up(sm) {
                .vs-image-with-caption__captions {
                    position: relative;
                }
            }
        }

        &--video {
            &.vs-image-with-caption--hero {
                .vs-image-with-caption__image-wrapper {
                    .vs-toggle-btn {
                        display: none;
                    }
                }
            }

            &.vs-image-with-caption--narrow {
                .vs-image-with-caption__image-wrapper {
                    .vs-toggle-btn {
                        display: none;
                    }
                }
            }

            .vs-image-with-caption {
                &__caption-wrapper {
                    display: none;
                    justify-content: flex-end;
                }
            }

            .vs-image-with-caption__captions {
                position: relative;
                top: auto;
                left: auto;
                background: $vs-color-background-bold;
            }

            .vs-caption {
                &__image-caption {
                    margin-bottom: $vs-spacer-050;
                }

                .row {
                    margin: 0;
                }
            }

            &.vs-image-with-caption--hero {
                .vs-image-with-caption__video-caption-wrapper {
                    padding: 0;
                }

                .vs-image-with-caption__caption-wrapper {
                    display: none;

                    .vs-caption {
                        position: relative;
                        bottom: auto;
                        right: auto;
                    }
                }

                &.vs-image-with-caption--show-caption {
                   .vs-image-with-caption__caption-wrapper {
                       display: flex;
                       margin-top: $vs-spacer-050;
                   }
               }
            }

            @include media-breakpoint-up(sm) {
                .vs-image-with-caption__video-caption-wrapper {
                    .vs-video-caption {
                        width: 100%;
                    }
                }
            }

            @include media-breakpoint-up(lg) {
                .vs-toggle-btn {
                    display: none;
                }

                .vs-image-with-caption__video-caption-wrapper {
                    display: flex;
                    justify-content: flex-end;
                    padding: 0;

                    .vs-video-caption--fullwidth {
                        width: 400px;
                    }

                    .vs-video-caption {
                        .vs-toggle-btn {
                            display: block;
                        }
                    }
                }

                .vs-image-with-caption__caption-wrapper {
                    justify-content: flex-end;
                    padding: 0;
                }

                .vs-video-caption--fullwidth {
                    .vs-caption {
                        position: absolute;
                        bottom: auto;
                        width: 400px;
                    }
                }

                .vs-toggle-btn {
                    right: 0;
                }

                &.vs-image-with-caption--hero {
                     .vs-image-with-caption__captions {
                        position: absolute;
                        bottom: 210px;
                        width: 100%;
                        right: 0;
                        z-index: 3;
                        background: transparent;
                    }
                }
            }
        }

        &--overlapped {
            .vs-toggle-btn {
                bottom: $vs-spacer-300;
                right: $vs-spacer-100;
            }
        }

        &--hero {
            margin-bottom: 0;
            background: $vs-color-background-bold;

            .vs-image-with-caption {
                &__image-wrapper {
                    max-height: 100vh;
                    overflow: hidden;
                    aspect-ratio: auto;

                    @supports not (aspect-ratio: 3/2) {
                        padding-bottom: 0;
                    }

                    .vs-toggle-btn {
                        @include media-breakpoint-between(sm, lg) {
                            display: block;
                        }
                    }

                    @include media-breakpoint-up(lg) {
                        height: 100vh;
                    }
                }

                &__caption-wrapper {
                    display: none;

                    @include media-breakpoint-up(sm) {
                        position: relative;
                    }

                    @include media-breakpoint-up(lg) {
                        display: block;
                    }

                    .vs-caption--large {
                        position: relative;
                        top: 0;

                        @include media-breakpoint-down(sm) {
                            text-align: left;
                            display: block;

                            .order-2 {
                                order: 1;
                            }

                            .order-1 {
                                order: 2;
                                flex: 0 0 auto;
                                width: auto;
                                max-width: 100%;
                                align-self: auto!important;
                            }

                            .vs-caption {
                                &__map-wrapper {
                                    padding-top: 0!important;
                                }

                                &__image-caption {
                                    margin-bottom: $vs-spacer-125;
                                }

                                &__caption-info {
                                    padding: $vs-spacer-075 $vs-spacer-050;
                                }
                            }
                        }

                        @include media-breakpoint-between(sm, lg) {
                            width: 100%;
                            height: auto;
                            text-align: left;
                        }

                        @include media-breakpoint-up(lg) {
                            bottom: 200px;
                            top: auto;
                            position: absolute;
                        }
                    }
                }
            }
        }

        &--svg {
            .vs-image-with-caption__image-wrapper {
                display: flex;
                justify-content: center;

                img {
                    width: auto;
                }
            }
        }
    }

    @include no-js {
        .vs-image-with-caption {
            &__image-wrapper {
                .vs-toggle-btn {
                    display: none;
                }
            }

            &--video {
                .vs-image-with-caption__video-caption-wrapper {
                    margin-top: 0;

                    .vs-video-caption {
                        .vs-toggle-btn {
                            display: none;
                        }
                    }
                }

                .vs-image-with-caption__caption-wrapper {
                    display: flex;
                }
            }

            &__caption-wrapper {
                display: block;
            }
        }

        .vs-image-with-caption--closed-default {
            .vs-image-with-caption {
                &__image-wrapper {
                    .vs-toggle-btn {
                        display: none;
                    }
                }

                &__caption-wrapper {
                    .vs-caption--fullwidth {
                        position: relative;
                        display: block;
                        text-align: left;
                    }
                }
            }
        }
    }
</style>
