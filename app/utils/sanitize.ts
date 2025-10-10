import sanitizeHtml from 'sanitize-html';

interface AttributeValue {
    [key: string]: string | number | boolean | null | undefined;
}

interface AnchorAttribs extends AttributeValue {
    href?: string;
}

interface TransformResult {
    tagName: 'a';
    attribs: AnchorAttribs;
}

type AnchorTransformer = (tagName: 'a', attribs: AnchorAttribs) => TransformResult;

interface SanitizeOptions {
    allowedTags: false | string[];
    allowedAttributes: false | Record<string, string[]>;
    transformTags: { a: AnchorTransformer };
}

export const sanitizeLinks = (html: string): string =>
    sanitizeHtml(html, {
        // 기본 허용을 유지하면서 a 태그만 변형
        allowedTags: false,
        allowedAttributes: false,
        transformTags: {
            'a': (tagName: 'a', attribs: AnchorAttribs): TransformResult => {
                const href: string = attribs.href || '';
                const isExternal: boolean = /^https?:\/\//i.test(href);
                if (isExternal) {
                    return {
                        tagName: 'a',
                        attribs: {
                            ...attribs,
                            target: '_blank',
                            rel: 'noopener noreferrer',
                        },
                    };
                }
                return { tagName: 'a', attribs };
            },
        },
    } as SanitizeOptions);