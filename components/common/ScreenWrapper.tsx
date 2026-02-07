import { ScreenWrapperProps } from "@/types";
import {
    Dimensions,
    Platform
} from "react-native";

const { height } = Dimensions.get("window");

const ScreenWrapper = ({
    style,
    children,
    showPattern = false,
    isModal = false,
    bgOpacity = 1,
}: ScreenWrapperProps) => {
    let paddingTop = Platform.OS === "ios" ? height * 0.06 : 40;
    let paddingBottom = 0;

    if (isModal) {
        paddingTop = Platform.OS === "ios" ? height * 0.02 : 45;
        paddingBottom = height * 0.02;
    }

    return ''

};

export default ScreenWrapper;