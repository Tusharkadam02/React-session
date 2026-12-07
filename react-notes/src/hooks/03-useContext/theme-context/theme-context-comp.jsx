import ThemeProvider from "./theme-provider"
import ThemeCard from "./themed-card"

//Step 3
const ThemeContextComp = () => {
    return (
        <ThemeProvider>
          <ThemeCard/>
        </ThemeProvider>
    );
};

export default ThemeContextComp;