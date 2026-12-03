import VsListicleItem from '@/components/listicle/ListicleItem.vue';

import VsIconList from '@/components/icon-list/IconList.vue';
import VsIconListItem from '@/components/icon-list/components/IconListItem.vue';
import VsImageWithCaption from '@/components/image-with-caption/ImageWithCaption.vue';
import VsCaption from '@/components/caption/Caption.vue';
import VsLink from '@/components/link/Link.vue';

export default {
    component: VsListicleItem,
    title: 'Components/Deprecated/ListicleItem',
    tags: ['deprecated'],
    decorators: [() => ({
        template: '<div style="max-width: 1150px;"><story /></div>',
    })],
};

const Template = (args) => ({
    components: {
        VsListicleItem,
        VsIconList,
        VsIconListItem,
        VsImageWithCaption,
        VsCaption,
        VsLink,
    },
    setup() {
        return {
            args,
        };
    },
    template: `
        <div style="background: #940f2c17; padding: 1rem; border: 1px solid #940F2C; margin-bottom: 1rem;">
            ⚠️ Deprecated: Use new article page layouts and guidance. This component will be removed in a future release.
            See the <a href="https://visitscotland.atlassian.net/wiki/spaces/DE/pages/1273397331/Listicle+Item+deprecated">Component migration docs.</a>
        </div>
        <ul style="list-style-type: none; padding: 0;">
            <VsListicleItem
                v-bind="args"
            >
                <template v-slot:image-slot>
                    <VsImageWithCaption :cookies-loaded="args.cookiesLoaded ?? true" :cookies-allowed="args.cookiesAllowed ?? true"
                        :imageSrc="args.imageSrc"
                        :altText="args.imageAltText"
                        :toggleButtonText="args.imageToggleText"
                    >
                        <template v-slot:img-caption>
                            <VsCaption 
                                :variant="args.imageVariant"
                                :latitude="args.imageLatitude"
                                :longitude="args.imageLongitude"
                            >
                                <template v-slot:caption>
                                    <span>{{ args.imageCaption }}</span>
                                </template>

                                <template v-slot:credit>
                                    <span>{{ args.imageCredit }}</span>
                                </template>
                            </VsCaption>
                        </template>
                    </VsImageWithCaption>
                </template>

                <template v-if="${'description-slot' in args}" v-slot:description-slot>
                    ${args['description-slot']}

                    <VsLink
                        v:if="args.ctaLink"
                        :href="args.ctaLink"
                    >
                        {{ args.ctaLabel }}
                    </VsLink>
                </template>

                <template v-if="${'facilities-slot' in args}" v-slot:facilities-slot>
                    ${args['facilities-slot']}
                </template>
            </VsListicleItem>
        </ul>
    `,
});

const description = `
    <p>The Standing Stones of Stenness make up a a small circle dating from the third millennium BC.
    It originally consisted of twelve stones, and The Watchstone and Barnhouse stone are also nearby.</p>
`;

const facilities = `
    <VsIconList title="Key Facilities">
        <VsIconListItem
            icon="vs-icon-facility-pets-welcome"
            label="Pets Welcome">
        </VsIconListItem>
        <VsIconListItem
            icon="vs-icon-facility-wheelchair-access"
            label="Wheelchair Access">
        </VsIconListItem>
        <VsIconListItem
            icon="vs-icon-facility-audio-loop"
            label="Hearing Loop">
        </VsIconListItem>
    </VsIconList>
`;

const base = {
    cookiesLoaded: true,
    cookiesAllowed: true,
    index: '1',
    title: 'The Standing Stones of Stenness',
    subTitle: 'Orkney Islands',
    'description-slot': description,
    'facilities-slot': facilities,
    'hippo-details': '',
    imageSrc: './fixtures/listicles/stenness.jpg',
    imageAltText: 'A photo of the Standing Stones of Stenness against a blue Sky',
    imageCaption: 'The Standing Stones of Stenness make up a a small circle dating from the third millennium BC. ',
    imageCredit: 'Historic Environment Scotland',
    imageToggleText: 'Toggle caption',
    ctaLink: '#',
    ctaLabel: 'Discover more about The Stones of Stenness',
};

export const Default = Template.bind({
});

Default.args = base;
