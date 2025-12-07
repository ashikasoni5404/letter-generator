"use client"

import { useEffect, useRef } from "react";

// A global promise to track the loading status of the TinyMCE script.
let tinymceScriptLoadingPromise = null;

const loadTinymceScript = () => {
    if (window.tinymce) {
        return Promise.resolve();
    }

    if (!tinymceScriptLoadingPromise) {
        tinymceScriptLoadingPromise = new Promise((resolve, reject) => {
            const script = document.createElement('script');
            script.src = '/tinymce/js/tinymce/tinymce.min.js';
            script.onload = () => resolve();
            script.onerror = (err) => reject(err);
            document.body.appendChild(script);
        });
    }

    return tinymceScriptLoadingPromise;
};
export default function TextEditor({ id, value, onEditorChange }) {
    const editorRef = useRef(null);

    useEffect(() => {
        loadTinymceScript().then(() => {
            if (!editorRef.current) {
                return;
            }

            window.tinymce.init({
                target: editorRef.current,
                license_key: 'gpl',
                menubar: false,
                min_height: 500,
                max_height: 800,
                resize: 'both',
                plugins: [
                    'advlist', 'autolink', 'lists', 'link', 'image', 'charmap', 'preview',
                    'anchor', 'searchreplace', 'visualblocks', 'fullscreen',
                    'insertdatetime', 'media', 'table', 'help', 'wordcount',
                    // Add these:
                    'code', 'codesample', 'emoticons', 'pagebreak', 'directionality',
                    // 'template', 
                    'quickbars', 'autoresize', 'importcss', 'nonbreaking',
                    'save',
                    // 'print', 'paste', 'hr'
                ],
                toolbar: 'undo redo | blocks | bold italic underline strikethrough | ' +
                    'alignleft aligncenter alignright alignjustify | ' +
                    'bullist numlist checklist outdent indent | ' +
                    'forecolor backcolor | ' +
                    // Add these options:
                    'fontfamily fontsize | ' +
                    'link image media codesample | ' +
                    'table hr pagebreak nonbreaking | ' +
                    'charmap emoticons | ' +
                    'fullscreen preview code help',
                content_style: 'body { font-family:Helvetica,Arial,sans-serif; font-size:14px }',
                setup: (editor) => {
                    editor.on('init', () => {
                        if (value) {
                            editor.setContent(value);
                        }
                    });
                    editor.on('change input undo redo', () => {
                        onEditorChange(editor.getContent());
                    });
                },
            });
        }).catch(err => console.error("Failed to load TinyMCE script:", err));

        return () => {
            const editor = window.tinymce?.get(id);
            if (editor) {
                editor.destroy();
            }
        };
    }, [id]);

    // This effect handles programmatic updates to the editor's value.
    useEffect(() => {
        const editor = window.tinymce?.get(id);

        // ==================================================================
        // THE FIX IS HERE
        // ==================================================================
        // WRONG: The editor instance does not have this method.
        // if (editor && editor.isInitialized()) {

        // CORRECT: Check the 'initialized' boolean property instead.
        if (editor && editor.initialized) {
            const currentContent = editor.getContent();
            if (currentContent !== value) {
                // Use the editor's own API to set content.
                // The 'value' can be null, so fallback to an empty string.
                editor.setContent(value || '');
            }
        }
    }, [value, id]);

    return (
        <textarea
            id={id}
            ref={editorRef}
        />
    );
}