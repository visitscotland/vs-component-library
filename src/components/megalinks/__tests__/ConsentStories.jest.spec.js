import { shallowMount } from '@vue/test-utils';
jest.mock('storybook/test', () => ({
}));
import {
    WithVideo, NoCookies, GreyThemeNoCookies,
} from '../../../../stories/components/MegalinksLinkList.stories';
import {WithHeroVideo, NoCookies as PageIntroNoCookies} from '../../../../stories/components/PageIntro.stories';

const mountStory = (story) => shallowMount(story(story.args), {
    global: {
        renderStubDefaultSlot: true,
        stubs: {
            VsPageIntro: {
                template: '<div><slot name="vs-intro-hero" /></div>', 
            },
        },
    },
});

describe('Story consent reaches nested components', () => {
    it.each([
        [WithVideo, true],
        [NoCookies, false],
        [GreyThemeNoCookies, false],
    ])('passes the megalink story consent to every card', (story, allowed) => {
        const wrapper = mountStory(story);
        const cards = wrapper.findAllComponents({
            name: 'VsMegalinkLinkList', 
        });
        expect(cards.length).toBeGreaterThan(0);
        cards.forEach((card) => {
            expect(card.props('cookiesLoaded')).toBe(true);
            expect(card.props('cookiesAllowed')).toBe(allowed);
        });
        wrapper.unmount();
    });

    it.each([
        [WithHeroVideo, true],
        [PageIntroNoCookies, false],
    ])('lets PageIntro consent override the imported hero story args', (story, allowed) => {
        const wrapper = mountStory(story);
        const hero = wrapper.findComponent({
            name: 'VsImageWithCaption', 
        });
        expect(hero.props('cookiesLoaded')).toBe(true);
        expect(hero.props('cookiesAllowed')).toBe(allowed);
        wrapper.unmount();
    });
});
