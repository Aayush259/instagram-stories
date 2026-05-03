
interface ProgressBarPrpos {
    percentage: number;
}

const ProgressBar: React.FC<ProgressBarPrpos> = ({ percentage }) => {
    return (

        <div className="pt-2 px-2">
            <div className="flex h-1 w-full"            >
                <div
                    className="h-full bg-white rounded-full"
                    style={{
                        width: `${percentage}%`
                    }}
                />
            </div>
        </div>
    );
}

export default ProgressBar;
