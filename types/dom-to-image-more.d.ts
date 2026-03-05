declare module 'dom-to-image-more' {
    interface Options {
        quality?: number
        cacheBust?: boolean
        width?: number
        height?: number
        scale?: number
        style?: Record<string, string>
        filter?: (node: Node) => boolean
        skipAutoScale?: boolean
        fontEmbedCss?: string
        bgcolor?: string
        imagePlaceholder?: string | undefined
    }

    export function toPng(
        node: HTMLElement,
        options?: Options
    ): Promise<string>

    export function toJpeg(
        node: HTMLElement,
        options?: Options
    ): Promise<string>

    export function toSvg(
        node: HTMLElement,
        options?: Options
    ): Promise<string>

    export function toBlob(
        node: HTMLElement,
        options?: Options
    ): Promise<Blob>

    export function toCanvas(
        node: HTMLElement,
        options?: Options
    ): Promise<HTMLCanvasElement>

    export default {
        toPng,
        toJpeg,
        toSvg,
        toBlob,
        toCanvas
    }
}
