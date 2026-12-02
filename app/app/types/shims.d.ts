declare module '@inotom/vue-curve-text' {
    import { DefineComponent } from 'vue'

    export const CurveText: DefineComponent<{
        width?: number | string
        height?: number | string
        r?: number
        offset?: string
        textid?: string
        color?: string
        debug?: boolean
    }>
}