import VsVideo from '@/components/video/Video.vue';

export default {
    component: VsVideo,
    title: 'Components/Media & data visualisation/Video',
    decorators: [() => ({
        template: '<div style="max-width: 520px;"><story /></div>',
    })],
};

const Template = (args) => ({
    components: {
        VsVideo,
    },
    setup() {
        return {
            args,
        };
    },
    template: `
        <div :class="args.jsDisabled ? 'no-js' : ''">
            <VsVideo :cookies-loaded="args.cookiesLoaded ?? true" :cookies-allowed="args.cookiesAllowed ?? true"
                v-bind="args"
            ></VsVideo>
        </div>
    `,
});

const base = {
    cookiesLoaded: true,
    cookiesAllowed: true,
    videoId: 'c05sg3G4oA4',
    noJsMessage: 'You need Javascript enabled to see this video',
    noCookiesMessage: 'You need cookies enabled to see this video',
    cookieBtnText: 'Manage cookies',
    jsDisabled: false,
};

export const Default = Template.bind();
Default.args = {
    ...base,
};

export const AmbientVideo = Template.bind();
AmbientVideo.args = {
    videoType: 'html5',
    videoSrc: 'fixtures/hero/video/lavendar-fields.mp4',
    posterImageSrc: 'fixtures/hero/images/lavendar-fields.jpg',
    playButtonLabel: 'Play video',
    pauseButtonLabel: 'Pause video',
    videoId: 'ambient-video',
};

export const NoCookies = Template.bind();
NoCookies.args = {
    ...base,
    cookiesLoaded: true,
    cookiesAllowed: false,
};

export const NoJavascript = Template.bind();
NoJavascript.args = {
    ...base,
    jsDisabled: true,
};
