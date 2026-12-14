export default `
    <VsVideo :cookies-loaded="true" :cookies-allowed="true"
        video-id="h9bQwcndGfo"
        error-message="Sorry, something's gone wrong. Please try again later"
        no-js-message="You need Javascript enabled to see this video"
        no-cookies-message="You need cookies enabled to see this video"
        cookie-btn-text="Manage cookies"
    />
    <VsMediaCaption 
        video-id="h9bQwcndGfo"
    >
        <template v-slot:caption>
            A promotional film inviting viewers to rediscover Scotland's landscapes and culture.
        </template>
    </VsMediaCaption>
`;
