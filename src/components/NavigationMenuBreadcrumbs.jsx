import  { Breadcrumbs } from '@mui/material';
import { Link } from 'react-router';

function NavigationMenuBreadcrumbs({ pathname }) {

    console.log("Pathname in NavigationMenuBreadcrumbs:", pathname.split('/'));
    const splittedPaths = pathname.split('/')

    return (

        <Breadcrumbs aria-label="breadcrumb" sx={{ margin: "1rem 0" }}>
            {
                splittedPaths.map((path, index) => {
                    if (path === '' && index === 0) return <Link key={index} to={"/"} style={{ textDecoration: 'none', color: 'inherit' }}>
                        Home
                    </Link>; // Skip empty paths
                    const to = '/' + splittedPaths.slice(1, index + 1).join('/');
                    return (
                        <Link key={index} to={to} style={{ textDecoration: 'none', color: 'inherit' }}>
                            {path.charAt(0).toUpperCase() + path.slice(1)}
                        </Link>
                    );
                })
            }
        </Breadcrumbs>

    );

}

export default NavigationMenuBreadcrumbs;