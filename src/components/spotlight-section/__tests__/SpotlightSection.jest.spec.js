import { shallowMount, config } from '@vue/test-utils';
import { createSSRApp } from 'vue';
import { renderToString } from 'vue/server-renderer';
import axe from '@/../test/unit/helpers/axe-helper';
import VsSpotlightSection from '../SpotlightSection.vue';

config.global.renderStubDefaultSlot = true;

const factoryShallowMount = (propsData) => shallowMount(VsSpotlightSection, {
    propsData: {
        heading: 'Test Heading',
        ctaLink: '#',
        ctaText: 'Learn More',
        ...propsData,
    },
});

describe('VsSpotlightSection', () => {
    it('should render a spotlight section component', () => {
        const wrapper = factoryShallowMount();
        const spotlightSection = wrapper.find('div[data-test=vs-spotlight-section]');

        expect(spotlightSection.exists()).toBe(true);
        expect(wrapper.classes()).toContain('vs-spotlight-section');
    });

    describe('props', () => {
        it('should render heading text', () => {
            const wrapper = factoryShallowMount();
            const heading = wrapper.find('.vs-spotlight-section__heading');

            expect(heading.text()).toContain('Test Heading');
        });

        it('should render description when provided', () => {
            const wrapper = factoryShallowMount({
                description: 'Test description',
            });

            expect(wrapper.text()).toContain('Test description');
        });

        it('should not render description when not provided', () => {
            const wrapper = factoryShallowMount();
            const description = wrapper.find('.vs-spotlight-section__description');

            expect(description.exists()).toBe(false);
        });

        it('should apply background image when imageSrc is provided', () => {
            const wrapper = factoryShallowMount({
                imageSrc: 'test-image.jpg',
            });

            expect(wrapper.attributes('style')).toContain('background-image: url("test-image.jpg?size=lg")');
        });

        it('should not apply background image when imageSrc is not provided', () => {
            const wrapper = factoryShallowMount();

            expect(wrapper.attributes('style')).toBeFalsy();
        });

        it.each([
            ['https://develop-brc.visitscotland.com/binaries/content/gallery/test/image.jpg', '?size=lg'],
            ['/binaries/content/gallery/test/image.jpg?preview=test', '?preview=test&size=lg'],
            ['/binaries/content/gallery/test/image.jpg#image', '?size=lg#image'],
        ])('resizes CMS gallery background %s', (imageSrc, suffix) => {
            const wrapper = factoryShallowMount({
                imageSrc,
            });

            expect(wrapper.element.style.backgroundImage).toContain(`/binaries/content/gallery/test/image.jpg${suffix}`);
        });

        it.each([
            '/binaries/content/gallery/test/image.jpg?size=md',
        ])('keeps already sized images unchanged: %s', (imageSrc) => {
            const wrapper = factoryShallowMount({
                imageSrc,
            });

            expect(wrapper.vm.backgroundImageSrc).toBe(imageSrc);
        });

        it.each([
            '/assets/images/illustrations/newsletter-background.jpg',
            'https://www.visitscotland.com/wsimgs/landscape.jpg',
            'https://images.example.com/landscape.jpg',
        ])('adds a resizer size regardless of the image path: %s', (imageSrc) => {
            const wrapper = factoryShallowMount({
                imageSrc,
            });

            expect(wrapper.vm.backgroundImageSrc).toBe(`${imageSrc}?size=lg`);
        });

        it('includes the resizer parameter in the server-rendered background', async() => {
            const html = await renderToString(createSSRApp(VsSpotlightSection, {
                heading: 'Test Heading',
                ctaLink: '#',
                ctaText: 'Learn More',
                imageSrc: '/binaries/content/gallery/test/image.jpg',
            }));

            expect(html).toContain('background-image:url(/binaries/content/gallery/test/image.jpg?size=lg)');
        });

        it.each([
            'https://example.com/image.svg',
            '/assets/image.SVG?version=2#illustration',
            '/binaries/content/gallery/test/image.svg',
            'data:image/svg+xml;base64,PHN2Zy8+',
        ])('does not resize SVG backgrounds: %s', (imageSrc) => {
            const wrapper = factoryShallowMount({
                imageSrc,
            });

            expect(wrapper.vm.backgroundImageSrc).toBe(imageSrc);
        });

        it('does not mistake an SVG reference in a raster image query for an SVG', () => {
            const wrapper = factoryShallowMount({
                imageSrc: 'https://example.com/image.jpg?reference=image.svg',
            });

            expect(wrapper.vm.backgroundImageSrc).toBe('https://example.com/image.jpg?reference=image.svg&size=lg');
        });

        it('should apply compact class when compact is true', () => {
            const wrapper = factoryShallowMount({
                compact: true,
            });

            expect(wrapper.classes()).toContain('vs-spotlight-section--compact');
        });

        it('should apply standard class when compact is false', () => {
            const wrapper = factoryShallowMount({
                compact: false,
            });

            expect(wrapper.classes()).toContain('vs-spotlight-section--standard');
        });

        it('should apply no-image class when imageSrc is not provided', () => {
            const wrapper = factoryShallowMount();

            expect(wrapper.classes()).toContain('vs-spotlight-section--no-image');
        });

        it('should not apply no-image class when imageSrc is provided', () => {
            const wrapper = factoryShallowMount({
                imageSrc: 'test-image.jpg',
            });

            expect(wrapper.classes()).not.toContain('vs-spotlight-section--no-image');
        });

        it('should generate correct classes for standard variant with image', () => {
            const wrapper = factoryShallowMount({
                compact: false,
                imageSrc: 'test.jpg',
            });

            expect(wrapper.classes()).toContain('vs-spotlight-section');
            expect(wrapper.classes()).toContain('vs-spotlight-section--standard');
            expect(wrapper.classes()).not.toContain('vs-spotlight-section--compact');
            expect(wrapper.classes()).not.toContain('vs-spotlight-section--no-image');
        });

        it('should generate correct classes for compact variant without image', () => {
            const wrapper = factoryShallowMount({
                compact: true,
                imageSrc: '',
            });

            expect(wrapper.classes()).toContain('vs-spotlight-section');
            expect(wrapper.classes()).toContain('vs-spotlight-section--compact');
            expect(wrapper.classes()).toContain('vs-spotlight-section--no-image');
            expect(wrapper.classes()).not.toContain('vs-spotlight-section--standard');
        });

        it('should render button in standard variant when ctaLink is provided', () => {
            const wrapper = factoryShallowMount({
                compact: false,
                ctaLink: '#test',
                ctaText: 'Click Me',
            });

            const button = wrapper.find('.vs-spotlight-section__cta-button');
            expect(button.exists()).toBe(true);
            expect(button.text()).toBe('Click Me');
        });

        it('should render button in compact variant when ctaLink is provided', () => {
            const wrapper = factoryShallowMount({
                compact: true,
                ctaLink: '#test',
                ctaText: 'Click Me',
            });

            const button = wrapper.find('.vs-spotlight-section__cta-button');
            expect(button.exists()).toBe(true);
            expect(button.text()).toBe('Click Me');
        });
    });

    describe(':slots', () => {
        it('renders the media slot wrapper when vs-spotlight-section-media slot is provided', () => {
            const wrapper = shallowMount(VsSpotlightSection, {
                propsData: {
                    heading: 'Test Heading',
                    ctaLink: '#',
                    ctaText: 'Learn More',
                },
                slots: {
                    'vs-spotlight-section-media': '<div class="test-media">Media content</div>',
                },
            });

            expect(wrapper.find('.vs-spotlight-section__media').exists()).toBe(true);
            expect(wrapper.find('.test-media').exists()).toBe(true);
        });

        it('does not render the media slot wrapper when vs-spotlight-section-media slot is not provided', () => {
            const wrapper = factoryShallowMount();

            expect(wrapper.find('.vs-spotlight-section__media').exists()).toBe(false);
        });
    });

    describe(':accessibility', () => {
        it('should not have aXe accessibility issues', async() => {
            const wrapper = factoryShallowMount();
            expect(await axe(wrapper.html())).toHaveNoViolations();
        });
    });
});
