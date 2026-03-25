type Props = {
    children: React.JSX.Element
}

export function Button({ children }: Props) {
    return (
        <button>{children}</button>
    )
}