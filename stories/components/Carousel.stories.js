import VsCarousel from '@/components/carousel/Carousel.vue';
import VsCarouselSlide from '@/components/carousel/components/CarouselSlide.vue';

export default {
    component: VsCarouselSlide,
    title: 'Components/Deprecated/Carousel',
    argTypes: {
        // Delete if empty
    },
    tags: ['deprecated'],
};

const Template = (args) => ({
    components: {
        VsCarousel,
        VsCarouselSlide,
    },
    setup() {
        return {
            args,
        };
    },
    template: `

        <div style="background: #940f2c17; padding: 1rem; border: 1px solid #940F2C; margin-bottom: 1rem;">
        ⚠️ Deprecated: Use new Content Swiper instead. 
        This component will be removed in a future release. 
        See the <a href="https://visitscotland.atlassian.net/wiki/spaces/DE/pages/1189052422/Carousel+deprecated">Component migration docs.</a> 
        </div>
        <div
            :class="args.jsDisabled ? 'no-js' : ''"
        >
            <VsCarousel
                :nextText="args.nextText"
                :prevText="args.prevText"
                :slidesXs="args.slidesXs"
                :slidesSm="args.slidesSm"
                :slidesMd="args.slidesMd"
                :slidesLg="args.slidesLg"
            >
                <VsCarouselSlide :cookies-loaded="args.cookiesLoaded ?? true" :cookies-allowed="args.cookiesAllowed ?? true"
                    v-for="n in ['0','1','2','3','4','5','6','7','8','9','10','11']"
                    :key="n"
                    v-bind="args"
                    :slide-index="n"
                >
                    <template
                        v-if="${'vs-carousel-slide-heading' in args}" v-slot:vs-carousel-slide-heading
                    >
                        ${args['vs-carousel-slide-heading']}
                    </template>
                </VsCarouselSlide>

                <template v-slot:vs-carousel-of>
                    of
                </template>
            </VsCarousel>
        </div>
    `,
});

const base = {
    cookiesLoaded: true,
    cookiesAllowed: true,
    nextText: 'Next Page',
    prevText: 'Prev Page',
    slidesXs: 1,
    slidesSm: 2,
    slidesMd: 3,
    slidesLg: 4,
    linkUrl: 'https://www.visitscotland.com',
    linkType: 'internal',
    imgSrc: 'fixtures/carousel/claire-standing-stones-craigh-na-dun-outlander.jfif',
    imgAlt: '',
    category: 'Tours',
    days: '',
    transport: '',
    transportName: '',
    'vs-carousel-slide-heading': 'Tour Scotland with Outlander',
    slideIndex: '0',
    jsDisabled: false,
};

export const Default = Template.bind({
});

Default.args = base;

export const WithPanels = Template.bind({
});

WithPanels.args = {
    ...base,
    days: '14',
    transport: 'fa-regular fa-bus',
    transportName: 'Bus',
};

export const Mobile = Template.bind({
});

Mobile.args = base;

Mobile.globals = {
    viewport: {
        value: 'mobile2',
    },
};

export const NoJavascript = Template.bind({
});

NoJavascript.args = {
    ...base,
    days: '14',
    transport: 'fa-regular fa-bus',
    transportName: 'Bus',
    jsDisabled: true,
};
