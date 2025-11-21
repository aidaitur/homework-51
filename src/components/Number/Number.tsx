interface Props {
    number: number;
}


const Number: React.FC<Props> = ({ number }: Props) => {

    return (
        <div>
            {number}
        </div>
    );
};

export default Number;