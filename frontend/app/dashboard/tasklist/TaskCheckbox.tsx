"use client";

type Props = {
    completed: boolean;
};

export default function TaskCheckbox({ completed }: Props) {
    return (
        <input
            type="checkbox"
            defaultChecked={completed}
            onChange={(event) => {
                console.log(event.target.checked);
            }}
        />
    );
}