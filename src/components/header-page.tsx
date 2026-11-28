type HeaderPageProps = {
    title: string;
    subtitle?: string;
};

const HeaderPage = ({ title, subtitle }: HeaderPageProps) => {
    return (
        <div className="page-header">
            <h1>{title}</h1>
            {subtitle && <p>{subtitle}</p>}
        </div>
    )
}

export default HeaderPage