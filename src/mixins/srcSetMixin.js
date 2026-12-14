const srcSetMixin = {
    computed: {
        fullSrcSet() {
            return `
                ${this.specificImgSize('xs')} 300w,
                ${this.specificImgSize('sm')} 600w,
                ${this.specificImgSize('md')} 1200w,
                ${this.specificImgSize('lg')} 2048w`;
        },
    },
    methods: {
        specificImgSize(size, src = this.src) {
            if (!src) {
                return '';
            }

            let connector = '?';

            if (src.includes('?')) {
                connector = '&';
            }

            return `${src}${connector}size=${size}`;
        },
    },
};

export default srcSetMixin;
