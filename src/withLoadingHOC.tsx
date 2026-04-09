import { Loader } from "./Loader.tsx"

export function withLoading(Component) {
    return function (props) {
        return (
            !props.isLoading && <Component {...props} /> ||
            props.isLoading && <Loader />
        )
    }
}
