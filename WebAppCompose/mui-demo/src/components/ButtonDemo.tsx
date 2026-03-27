// src/components/ButtonDemo.tsx
import { Button } from '@mui/material';
//加入Button组件的演示
import React from 'react';


const ButtonDemo: React.FC = () => {    
    return (
        <div>
            {/*加入onClick事件*/}
            <Button variant="contained" color="primary" onClick={() => alert('Primary Button clicked')}>
                Primary Button
            </Button>
            <Button variant="outlined" color="secondary" onClick={() => alert('Secondary Button clicked')}  >
                Secondary Button
            </Button>
            <Button variant="text" disabled>
                Disabled Button
            </Button>
        </div>
    );
}


export default ButtonDemo;