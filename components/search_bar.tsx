import React from "react";
import { Mic, Search } from "lucide-react-native";
import { TextInput, View } from "react-native";

type SearchBarProps = {
    value: string;
    onChangeText: (text: string) => void;
    placeholder?: string;
    onSubmitEditing?: () => void;
    rightIcon?: Boolean;
    className?: string;
    inputClassName?: string;
};

export function SearchBar({
    value,
    onChangeText,
    placeholder = "Buscar por tema, direito ou lei",
    onSubmitEditing,
    rightIcon = false,
    className = "",
    inputClassName = "",
}: SearchBarProps) {
    return (
        <View
            className={`h-full w-full justify-center rounded-[100px] border border-[#DDDDDD] bg-white px-6 shadow-sm ${className}`}
        >
            <View className="flex-row items-center gap-4">
                <Search size={20} color="#727272" strokeWidth={2.2} />

                <TextInput
                    value={value}
                    onChangeText={onChangeText}
                    placeholder={placeholder}
                    placeholderTextColor="#8C8C8C"
                    onSubmitEditing={onSubmitEditing}
                    returnKeyType="search"
                    className={`flex-1 font-poppins-regular text-[17px] text-black ${inputClassName}`}
                />
                {rightIcon ? (
                    <Mic size={23} color="#727272" strokeWidth={2} />
                ) : null}
            </View>
        </View>
    );
}