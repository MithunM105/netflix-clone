import React from 'react';
import Main from '../components/Main';
import Row from '../components/Row';
import { mockData } from '../mockData';

const Home = () => {
    return (
        <>
            <Main />
            <Row rowID='1' title='Trending' movies={mockData.trending} />
            <Row rowID='2' title='Top Rated' movies={mockData.topRated} />
            <Row rowID='3' title='Action' movies={mockData.action} />
            <Row rowID='4' title='Comedy' movies={mockData.comedy} />
            <Row rowID='5' title='Horror' movies={mockData.horror} />
            <Row rowID='6' title='Romance' movies={mockData.romance} />
        </>
    );
};

export default Home;
