import VsMainMap from '@/custom-components/maps/MainMap.vue';
import mapCategoryLabels from '@/assets/fixtures/custom-components/main-map/map-labels.json';
import mapCategoryLabelsItalian from '@/assets/fixtures/custom-components/main-map/map-labels-italian.json';
import featuredPlaces from '@/assets/fixtures/custom-components/main-map/map-featured-places.json';

export default {
    component: VsMainMap,
    title: 'Custom components/Main Map',
    argTypes: {
    },
    parameters: {
        layout: 'fullscreen',
    },
};

const Template = (args) => ({
    components: {
        VsMainMap,
    },
    setup() {
        return {
            args,
        };
    },
    template: `
        <div :class="args.jsDisabled ? 'no-js' : ''">
            <VsMainMap :cookies-loaded="args.cookiesLoaded ?? true" :cookies-allowed="args.cookiesAllowed ?? true" v-bind="args" />
        </div>
    `,
});

const base = {
    cookiesLoaded: true,
    cookiesAllowed: true,
    mapId: '80fe83bd0f6b4f3f24adc270',
    mapTypeVector: true,
    center: {
        lat: 56.490153,
        lng: -4.10959,
    },
    zoom: 6,
    radius: 5000,
    categoriesLocation: './fixtures/custom-components/main-map/map-categories.json',
    featuredPlaces,
    categoryLabels: mapCategoryLabels,
    jsDisabled: false,
    noResultsMessage: 'We couldn\'t find anything here.',
    resetMapNoResultsMessage: 'Reset the map to explore more locations.',
    noJsMessage: 'JavaScript is required to use the map. Enable JavaScript then reload the page to use the map.',
    noCookiesMessage: 'Cookies are required to use the map',
    cookieBtnText: 'Manage cookies',
    labels: {
        heading: 'Discover your Scotland',
        closeSidebarBtn: 'Close Sidebar',
        searchBarAriaLabel: 'Search the map',
        inputPlaceholder: 'Type in your keyword',
        searchButton: 'Search',
        clearMap: 'Clear all',
        subFilterHeader: 'Refine your results',
        searchResults: 'Search results for ',
        openSidebarButton: 'openSidebarButton',
        resetLocation: 'All locations',
        locationSelect: 'Refine your results by location',
        searchAreaButton: 'Search this area',
    },
    alertText: 'A selection of places matching your search is shown below. Up to 20 results are displayed.',
};

export const Default = Template.bind();

Default.args = base;

export const Espanol = Template.bind();

Espanol.args = {
    ...base,
    noResultsMessage: 'No pudimos encontrar nada aquí.',
    resetMapNoResultsMessage: 'Restablezca el mapa para explorar más ubicaciones.',
    labels: {
        heading: 'Descubre tu Escocia',
        closeSidebarBtn: 'Cerrar barra lateral',
        searchBarAriaLabel: 'Buscar en el mapa',
        inputPlaceholder: 'Escribe tu palabra clave',
        searchButton: 'Buscar',
        clearMap: 'Borrar mapa',
        subFilterHeader: 'Perfecciona tus resultados',
        searchResults: 'Resultados de la búsqueda para ',
        openSidebarButton: 'Abrir barra lateral',
        resetLocation: 'Todas las ubicaciones',
        locationSelect: 'Refina tus resultados por ubicación',
        searchAreaButton: 'Busca en esta zona',
    },
    languageCode: 'es',
};

export const Italiano = Template.bind();
Italiano.args = {
    ...base,
    categoryLabels: mapCategoryLabelsItalian,
    noResultsMessage: 'Non abbiamo trovato niente qui. Prova a zoomare indietro per vedere altri luoghi.',
    resetMapNoResultsMessage: 'Reset',
    labels: {
        heading: 'Esplora la Scozia',
        closeSidebarBtn: 'Chiudi il pannello di ricerca e filtri',
        searchBarAriaLabel: 'Buscar en el mapa',
        inputPlaceholder: 'Digita la tua parola chiave',
        searchButton: 'Cerca',
        clearMap: 'Cancella tutto',
        subFilterHeader: 'Affina i tuoi risultati',
        searchResults: 'Risultati della ricerca per',
        openSidebarButton: 'Menu della mappa',
        resetLocation: 'Tutte le località',
        locationSelect: 'Affina i risultati in base alla località',
        searchAreaButton: 'Cerca in questa zona',
    },
    languageCode: 'it',
    alertText: 'Vengono visualizzati i luoghi corrispondenti alla tua ricerca. Vengono visualizzati fino a 20 risultati.',
};

export const NoJavascript = Template.bind();

NoJavascript.args = {
    ...base,
    jsDisabled: true,
};

export const NoCookies = Template.bind();

NoCookies.args = {
    ...base,
    cookiesLoaded: true,
    cookiesAllowed: false,
};
