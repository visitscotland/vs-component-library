import { shallowMount } from '@vue/test-utils';
import axe from '@/../test/unit/helpers/axe-helper';
import { setActivePinia, createPinia } from 'pinia';
import mapboxgl from 'mapbox-gl';

import VsMap from '../Map.vue';
import placeData from '../../../assets/fixtures/maps/places-data.json';

jest.mock('@/stores/map.store.ts');

mapboxgl.supported = jest.fn();

const factoryShallowMount = () => shallowMount(VsMap, {
    propsData: {
        mapId: 'vs-map',
        isVisible: true,
        places: [
        ],
        regions: [
        ],
    },
});

let wrapper;

const mockAddMethod = jest.fn();
const mockMarkerMethod = jest.fn();

beforeEach(() => {
    setActivePinia(createPinia());
    wrapper = factoryShallowMount();

    wrapper.vm.initialiseMapComponent = jest.fn();
    wrapper.vm.initialiseMapFeatures = mockAddMethod;
    wrapper.vm.initialiseMapMarkers = mockMarkerMethod;
});

describe('VsMap', () => {
    it('should render a map component with the data-test attribute `vs-map`', () => {
        expect(wrapper.find('[data-test="vs-map"]').exists()).toBe(true);
    });

    describe(':props', () => {
        it('should use the `mapId` prop for an id attribute div element', () => {
            expect(wrapper.find('.vs-map__map').attributes('id')).toBe('vs-map');
        });
    });
    describe(':methods', () => {
        it('should add map features when places props change', async() => {
            wrapper.setProps({
                places: placeData.features,
            });
            await wrapper.vm.$nextTick();

            expect(mockAddMethod).toHaveBeenCalled();
        });

        it('should add map markers when places props change', async() => {
            wrapper.setProps({
                places: placeData.features,
            });
            await wrapper.vm.$nextTick();

            expect(mockMarkerMethod).toHaveBeenCalled();
        });

        it('should include image alt text in popup html when provided', () => {
            const popupHtml = wrapper.vm.getPopupHtml({
                properties: {
                    imageSrc: 'https://example.com/image.jpg',
                    imageAlt: 'Map location thumbnail',
                    stopCount: 2,
                    title: 'Glasgow',
                },
            });

            expect(popupHtml).toContain('alt="Map location thumbnail"');
        });

        it('should default popup image alt text to empty when missing', () => {
            const popupHtml = wrapper.vm.getPopupHtml({
                properties: {
                    imageSrc: 'https://example.com/image.jpg',
                    stopCount: 2,
                    title: 'Glasgow',
                },
            });

            expect(popupHtml).toContain('alt=""');
        });
    });

    describe(':accessibility', () => {
        it('should not have aXe accessibility issues', async() => {
            expect(await axe(wrapper.html())).toHaveNoViolations();
        });
    });
});
