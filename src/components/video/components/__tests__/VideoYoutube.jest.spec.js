import { shallowMount, config } from '@vue/test-utils';
import axe from '@/../test/unit/helpers/axe-helper';
import { setActivePinia, createPinia } from 'pinia';
import VsVideoYoutube from '../VideoYoutube.vue';


config.global.renderStubDefaultSlot = true;

const videoId = 'C0DPdy98e4c';
const singleMinuteDescriptor = '%s minute';
const pluralMinuteDescriptor = '%s minutos';
const language = 'de';

const noJsContent = 'Js is off';
const noCookiesContent = 'Cookies are off';
const cookieButtonContent = 'Manage cookies';

function mountOptions() {
    return {
        propsData: {
            cookiesLoaded: true,
            cookiesAllowed: true,
            videoId,
            singleMinuteDescriptor,
            pluralMinuteDescriptor,
            language,
            noJsMessage: noJsContent,
            noCookiesMessage: noCookiesContent,
            cookieBtnText: cookieButtonContent,
            player: null,
        },
    };
}

const factoryShallowMount = (props = {
}) => shallowMount(VsVideoYoutube, {
    props: {
        cookiesLoaded: true,
        cookiesAllowed: true,
        ...mountOptions().propsData,
        ...props,
    },
});

describe('VsVideo', () => {
    beforeEach(() => {
        setActivePinia(createPinia());
    });

    it('should render a component `vs-video-youtube`', () => {
        const wrapper = factoryShallowMount();

        expect(wrapper.find('div[data-test=vs-video-youtube]').exists()).toBe(true);
    });

    describe(':accessibility', () => {
        it('should not have aXe accessibility issues', async() => {
            const wrapper = factoryShallowMount();
            expect(await axe(wrapper.html())).toHaveNoViolations();
        });
    });

    describe(':props', () => {
        it('should pass a videoId prop to the youtube component', async() => {
            const wrapper = factoryShallowMount();

            await wrapper.setProps({
                cookiesLoaded: true,
                cookiesAllowed: true,
            });

            await wrapper.vm.$nextTick();

            expect(wrapper.find('vue-youtube-stub').attributes('video-id')).toBe(videoId);
        });

        it('should pass a language prop to `playerVars` data object', () => {
            const wrapper = factoryShallowMount();

            expect(wrapper.vm.playerVars.hl).toBe('de');
        });

        it('renders youtube player when videoType is youtube and videoId provided', () => {
            const wrapper = factoryShallowMount({
                videoId,
            });

            expect(wrapper.find('vue-youtube-stub').exists()).toBe(true);
        });
    });

    describe(':data', () => {
        it('should show a roundedDuration that rounds up, if the duration is 0 minutes and < 30 seconds', async() => {
            const wrapper = factoryShallowMount();

            // a 25 second video, which should round to 1 minute
            wrapper.vm.formatTime(25);

            await wrapper.vm.$nextTick();

            expect(wrapper.vm.duration.roundedMinutes).toContain('1');
        });

        it('should show a roundedDuration that rounds down, if the duration is x minutes and < 30 seconds', async() => {
            const wrapper = factoryShallowMount();

            // a 1 minute 20 second video, which should round down to 1 minute
            wrapper.vm.formatTime(80);

            expect(wrapper.vm.duration.roundedMinutes).toContain('1');
        });

        it('should show a roundedDuration that rounds up, if the duration is x minutes and >= 30 seconds', async() => {
            // a 1 minute 30 second video, which should round up to 2 minutes
            const wrapper = factoryShallowMount();

            wrapper.vm.formatTime(90);

            expect(wrapper.vm.duration.roundedMinutes).toContain('2');
        });

        it('should show render the singleMinuteDescriptor for a 1 minute video', async() => {
            // a 1 minute 20 second video, which should round down to 1 minute
            const wrapper = factoryShallowMount();

            wrapper.vm.formatTime(80);

            expect(wrapper.vm.duration.roundedMinutes).toBe(
                singleMinuteDescriptor.replace('%s', '1'),
            );
        });

        it('should render the pluralMinuteDiscriptor for a multi minute video', async() => {
            const wrapper = factoryShallowMount();

            // a 3 minute 40 second video, which should round up to 4 minute
            wrapper.vm.formatTime(220);

            expect(wrapper.vm.duration.roundedMinutes).toBe(
                pluralMinuteDescriptor.replace('%s', '4'),
            );
        });

        it('renders content inserted into the `embedIntroCopyNoJs` slot', () => {
            const wrapper = factoryShallowMount();
            expect(wrapper.text()).toContain(noJsContent);
        });
    });

    describe(':methods', () => {
        it('should call the playVideo method when receiving emitted event', () => {
            jest.useFakeTimers();
            const wrapper = factoryShallowMount();
            const mockPlayMethod = jest.fn();
            wrapper.vm.playVideo = mockPlayMethod;

            wrapper.vm.emitter.emit('video-controls', {
                action: 'play',
                id: videoId,
            });

            // wait for setTimeout to run
            jest.advanceTimersByTime(1500);

            expect(mockPlayMethod).toHaveBeenCalled();
        });

        it('should call the pauseVideo method when receiving emitted event', () => {
            jest.useFakeTimers();
            const wrapper = factoryShallowMount();
            const mockPauseMethod = jest.fn();
            wrapper.vm.pauseVideo = mockPauseMethod;

            wrapper.vm.emitter.emit('video-controls', {
                action: 'pause',
                id: videoId,
            });

            // wait for setTimeout to run
            jest.advanceTimersByTime(1500);

            expect(mockPauseMethod).toHaveBeenCalled();
        });

        it('should return the formatted time in minutes and seconds', async() => {
            const wrapper = factoryShallowMount();
            wrapper.vm.formatTime(210);

            expect(wrapper.vm.duration.minutes).toBe(3);
            expect(wrapper.vm.duration.seconds).toBe(30);
        });
    });

    describe(':lazyLoad', () => {
        let mockCallback;
        let originalIntersectionObserver;

        beforeEach(() => {
            originalIntersectionObserver = global.IntersectionObserver;
            mockCallback = null;
            global.IntersectionObserver = jest.fn().mockImplementation((callback) => {
                mockCallback = callback;
                return {
                    observe: jest.fn(),
                    unobserve: jest.fn(),
                    disconnect: jest.fn(),
                };
            });
        });

        afterEach(() => {
            global.IntersectionObserver = originalIntersectionObserver;
        });

        it('should NOT render VueYoutube when lazyLoad is true and isLoaded is false', () => {
            const wrapper = factoryShallowMount({
                lazyLoad: true,
            });
            expect(wrapper.find('vue-youtube-stub').exists()).toBe(false);
        });

        it('should render VueYoutube when lazyLoad is false', () => {
            const wrapper = factoryShallowMount({
                lazyLoad: false,
            });
            expect(wrapper.find('vue-youtube-stub').exists()).toBe(true);
        });

        it('should render VueYoutube when lazyLoad is true but isLoaded becomes true', async() => {
            const wrapper = factoryShallowMount({
                lazyLoad: true,
            });
            await wrapper.setData({
                isLoaded: true,
            });
            expect(wrapper.find('vue-youtube-stub').exists()).toBe(true);
        });

        it('should setup IntersectionObserver when lazyLoad is true', () => {
            const wrapper = factoryShallowMount({
                lazyLoad: true,
            });
            expect(wrapper.vm.observer).not.toBeNull();
            expect(wrapper.vm.observer.observe).toHaveBeenCalled();
        });

        it('should set isLoaded to true when IntersectionObserver fires', async() => {
            const wrapper = factoryShallowMount({
                lazyLoad: true,
            });
            mockCallback([{
                intersectionRatio: 1,
            }]);
            expect(wrapper.vm.isLoaded).toBe(true);
        });
    });
});
