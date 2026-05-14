import * as React from "react";
import { View } from "react-native";
import { UserSelectButton } from "./UserSelectButton";
import { UserSelectDropdown } from "./UserSelectDropdown";

type User = {
    id: string;
    name: string;
};

type Props = {
    users: User[];
};

export function UserSelect({ users }: Props) {
    const [open, setOpen] = React.useState(false);
    const [selected, setSelected] = React.useState<User | null>(null);

    return (
        <View className="w-full">
            <UserSelectButton
                label={selected ? selected.name : "Seleccionar Trabajador/a"}
                onPress={() => setOpen(!open)}
            />

            {open && (
                <UserSelectDropdown
                    users={users}
                    onSelect={(user) => {
                        setSelected(user);
                        setOpen(false);
                    }}
                />
            )}
        </View>
    );
}
