import { useBlockProps } from '@wordpress/block-editor';

const Save = ({ attributes }) => {
    const { lottieJsonUrl, loop, playOnHover } = attributes;
    const blockProps = useBlockProps.save({
        'data-lottie-url': lottieJsonUrl,
        'data-lottie-loop': loop,
        'data-lottie-play-on-hover': playOnHover,
    });

    return (
        <div {...blockProps}>
            {/* This container will be populated by view.js */}
        </div>
    );
};

export default Save;
