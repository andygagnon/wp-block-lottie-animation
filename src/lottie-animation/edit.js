import { useBlockProps, InspectorControls } from '@wordpress/block-editor';
import { PanelBody, ToggleControl } from '@wordpress/components';
import { useState, useEffect, useRef } from '@wordpress/element';
import { MediaUpload, MediaUploadCheck } from '@wordpress/block-editor';
import lottie from 'lottie-web';
import './editor.scss';

const Edit = ({ attributes, setAttributes }) => {
    const { lottieJsonUrl, loop, playOnHover } = attributes;
    const blockProps = useBlockProps();
    const containerRef = useRef();
    const lottieInstance = useRef(null);

    // This effect handles the Lottie animation lifecycle
    useEffect(() => {
        if (lottieInstance.current) {
            lottieInstance.current.destroy();
        }

        if (lottieJsonUrl && containerRef.current) {
            const animationOptions = {
                container: containerRef.current,
                renderer: 'svg',
                loop: loop,
                autoplay: !playOnHover,
                path: lottieJsonUrl,
            };
            lottieInstance.current = lottie.loadAnimation(animationOptions);

            // Add hover event listener if playOnHover is enabled
            if (playOnHover) {
                lottieInstance.current.stop();
                containerRef.current.addEventListener('mouseenter', () => {
                    lottieInstance.current.play();
                });
                containerRef.current.addEventListener('mouseleave', () => {
                    lottieInstance.current.stop();
                });
            }
        }

        return () => {
            if (lottieInstance.current) {
                lottieInstance.current.destroy();
            }
        };
    }, [lottieJsonUrl, loop, playOnHover]);

    const onFileSelect = (media) => {
        setAttributes({ lottieJsonUrl: media.url });
    };

    return (
        <>
            <InspectorControls>
                <PanelBody title="Lottie Animation Settings">
                    <ToggleControl
                        label="Loop Animation"
                        checked={loop}
                        onChange={(newLoop) => setAttributes({ loop: newLoop })}
                    />
                    <ToggleControl
                        label="Play on Hover"
                        checked={playOnHover}
                        onChange={(newPlayOnHover) => setAttributes({ playOnHover: newPlayOnHover })}
                    />
                </PanelBody>
            </InspectorControls>

            <div {...blockProps}>
                <div className="lottie-block-container" ref={containerRef}>
                    {!lottieJsonUrl && (
                        <MediaUploadCheck>
                            <MediaUpload
                                onSelect={onFileSelect}
                                allowedTypes={['application/json']}
                                render={({ open }) => (
                                    <button onClick={open} className="lottie-block-upload-button">
                                        Upload Lottie JSON
                                    </button>
                                )}
                            />
                        </MediaUploadCheck>
                    )}
                </div>
            </div>
        </>
    );
};

export default Edit;
