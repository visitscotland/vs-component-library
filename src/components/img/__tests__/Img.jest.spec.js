import { shallowMount, mount } from '@vue/test-utils';
import axe from '@/../test/unit/helpers/axe-helper';
import VsImg from '../Img.vue';

const slotText = 'Image text';
const imgUrl = 'https://cimg.visitscotland.com/cms-images/attractions/outlander/claire-standing-stones-craigh-na-dun-outlander';

const factoryShallowMount = (propsData, provideData) => shallowMount(VsImg, {
    slots: {
        default: slotText,
    },
    propsData: {
        src: `${imgUrl}`,
        alt: 'Claire standing stones',
        ...propsData,
    },
    global: {
        provide: {
            ...provideData,
        },
    },
});

const factoryMount = (propsData, provideData) => mount(VsImg, {
    slots: {
        default: slotText,
    },
    propsData: {
        src: `${imgUrl}`,
        alt: 'Claire standing stones',
        ...propsData,
    },
    global: {
        provide: {
            ...provideData,
        },
    },
});

describe('VsImg', () => {
    it('should render a b-img-stub', () => {
        const wrapper = factoryShallowMount();

        expect(wrapper.element.tagName).toBe('B-IMG-STUB');
    });

    describe(':props', () => {
        it('should accept and render a `src` property', () => {
            const wrapper = factoryShallowMount();

            expect(wrapper.attributes('src')).toBe(`${imgUrl}`);
        });

        it('should accept and render an `alt` property', () => {
            const wrapper = factoryShallowMount();

            expect(wrapper.attributes('alt')).toBe('Claire standing stones');
        });

        it('should fall back to the xxs image size when a `lowResImage` prop is not provided', () => {
            const wrapper = factoryMount();

            expect(wrapper.attributes('style')).toContain(`${imgUrl}?size=xxs`);
        });

        it('should use the provided `lowResImage` prop when available', () => {
            const wrapper = factoryMount({
                lowResImage: 'https://example.com/low-res.jpg',
            });

            expect(wrapper.attributes('style')).toContain('https://example.com/low-res.jpg');
        });

        it('should fall back to the xxs image size when the low res image is an empty string', () => {
            const wrapper = factoryMount({
                lowResImage: '',
            });

            expect(wrapper.attributes('style')).toContain(`${imgUrl}?size=xxs`);
        });

        it('should not set a background image style for SVG images', () => {
            const wrapper = factoryMount({
                src: 'https://example.com/image.svg',
            });

            expect(wrapper.attributes('style')).toBeUndefined();
        });

        it('should not treat a URL with ".svg" in the query string as an SVG', () => {
            const wrapper = factoryMount({
                src: 'https://example.com/image.jpg?format=.svg&size=large',
            });

            expect(wrapper.vm.isSvg).toBe(false);
            expect(wrapper.vm.resolvedLowResImage).toContain('size=xxs');
        });

        it('should treat data URL SVG content as an SVG', () => {
            const wrapper = factoryShallowMount({
                src: 'data:image/svg+xml;base64,PHN2Zy8+',
            });

            expect(wrapper.vm.isSvg).toBe(true);
            expect(wrapper.vm.resolvedLowResImage).toBeNull();
            expect(wrapper.vm.computedSrcSet).toBeNull();
        });

        it('should set a `generic-lqip` class if `useGenericLqip` is set to true', () => {
            const wrapper = factoryMount({
                useGenericLqip: true,
            });

            expect(wrapper.classes('generic-lqip')).toBe(true);
        });

        it('should set an `img-fluid` class if the `fluid` property is truthy', () => {
            const wrapper = factoryMount({
                fluid: true,
            });

            expect(wrapper.classes('img-fluid')).toBe(true);
        });

        it('should set an `img-fluid` class and a `w-100` class if the `fluid-grow` property is truthy', () => {
            const wrapper = factoryMount({
                fluidGrow: true,
            });

            expect([
                wrapper.classes('img-fluid'),
                wrapper.classes('w-100'),
            ]).toEqual([
                true, true,
            ]);
        });

        it('should construct the srcSet using a ? if the src contains no query parameter', async() => {
            const wrapper = factoryShallowMount({
                src: 'https://cimg.visitscotland.com/cms-images/attractions/outlander/claire-standing-stones-craigh-na-dun-outlander',
            });

            await expect(wrapper.attributes('srcset')).toContain('?size=');
        });

        it('should construct the srcSet using an & if the src contains a query parameter', async() => {
            const wrapper = factoryShallowMount({
                src: 'https://cimg.visitscotland.com/cms-images/attractions/outlander/claire-standing-stones-craigh-na-dun-outlander?preview-token=test',
            });

            await expect(wrapper.attributes('srcset')).toContain('&size=');
        });

        it('should construct a full width `sizes` attribute if no grid properties are provided', () => {
            const wrapper = factoryMount();

            expect(wrapper.attributes('loading')).toBe('lazy');
            expect(wrapper.attributes('sizes')).toBe('100vw');
        });

        it('should construct a responsive `sizes` attribute if grid properties are provided', () => {
            const wrapper = factoryMount(
                {
                },
                {
                    cols: 12,
                    md: 6,
                    lg: 3,
                },
            );

            expect(wrapper.attributes('sizes')).toBe('(min-width: 992px) 25vw, (min-width: 769px) 50vw, 100vw');
        });

        it.each(['3 / 2', '2 / 3'])('enables auto before load for CSS ratio %s', async(ratio) => {
            const computedStyle = jest.spyOn(window, 'getComputedStyle').mockReturnValue({
                aspectRatio: ratio,
            });
            try {
                const wrapper = factoryMount();
                await wrapper.vm.$nextTick();

                expect(wrapper.vm.imageLoaded).toBe(false);
                expect(wrapper.attributes('sizes')).toBe('auto, 100vw');
                expect(wrapper.element.style.aspectRatio).toBe('');

                await wrapper.setProps({
                    useLazyLoading: false,
                });
                expect(wrapper.attributes('sizes')).toBe('100vw');
            } finally {
                computedStyle.mockRestore();
            }
        });

        it.each(['auto', 'auto 3 / 2', ''])('keeps the fallback after loading when CSS ratio is %s', async(ratio) => {
            const computedStyle = jest.spyOn(window, 'getComputedStyle').mockReturnValue({
                aspectRatio: ratio,
            });
            try {
                const wrapper = factoryMount();
                await wrapper.vm.$nextTick();
                await wrapper.trigger('load');

                expect(wrapper.attributes('sizes')).toBe('100vw');
                expect(wrapper.element.style.length).toBe(0);
            } finally {
                computedStyle.mockRestore();
            }
        });

        it('omits sizes for SVGs even when CSS defines a ratio', async() => {
            const wrapper = factoryMount({
                src: 'https://example.com/image.svg',
            });
            await wrapper.vm.$nextTick();

            expect(wrapper.attributes('sizes')).toBeUndefined();
        });

        it('resets the placeholder and checks the CSS ratio again when src changes', async() => {
            const computedStyle = jest.spyOn(window, 'getComputedStyle').mockReturnValue({
                aspectRatio: '3 / 2',
            });
            try {
                const wrapper = factoryMount();
                await wrapper.vm.$nextTick();
                await wrapper.trigger('load');
                computedStyle.mockReturnValue({
                    aspectRatio: 'auto',
                });
                await wrapper.setProps({
                    src: 'https://example.com/portrait.jpg',
                });
                await wrapper.vm.$nextTick();

                expect(wrapper.attributes('sizes')).toBe('100vw');
                expect(wrapper.element.style.backgroundImage).toContain('portrait.jpg?size=xxs');
            } finally {
                computedStyle.mockRestore();
            }
        });
    });

    describe(':accessibility', () => {
        it('should not have aXe accessibility issues', async() => {
            const wrapper = factoryMount();
            expect(await axe(wrapper.html())).toHaveNoViolations();
        });
    });
});
