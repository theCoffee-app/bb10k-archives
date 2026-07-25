import { Button } from '@mui/material';

export default function ShirtButton({ label, targetData, activeData, setActiveData }) {
    // Check if this specific button's data matches the currently active data
    const isActive = activeData === targetData;

    return (
        <Button 
            variant={isActive ? "contained" : "outlined"} 
            onClick={() => setActiveData(targetData)}
            sx={{
                backgroundColor: isActive ? 'black' : '#fff',
                color: isActive ? '#fff' : 'black',
                '&:hover': { backgroundColor: isActive ? '#333' : 'grey', }
                }}
        >
            {label}
        </Button>
    );
}