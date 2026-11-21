import {Box,Flex,Container,Section,Grid,GridItem,type LayoutProps,type Responsive} from '../index.js';
const spacing:Responsive<0|1|2>={initial:0,md:2};void spacing;
<Box padding="surfaceInset" marginBlock={{initial:'sectionGap',md:6}}><Flex gap="controlGap"/></Box>;
// @ts-expect-error role names are closed
<Box gap="arbitraryGap"/>;
<Box padding={{initial:2,xl:6}} inlineSize="100%" blockSize="75dvh"/>;
<Flex direction={{initial:'column',md:'row'}} gap={3}><Box grow={1}/></Flex>;
<Container maxInlineSize="reading"><Section paddingBlock={5}><Grid columns={{initial:1,md:3}}><GridItem span={1}/></Grid></Section></Container>;
// @ts-expect-error responsive objects require a base value
<Box padding={{md:2}}/>;
// @ts-expect-error spacing steps are closed
<Box padding={15}/>;
// @ts-expect-error raw styles bypass design contracts
<Box style={{padding:7}}/>;
// @ts-expect-error direction must not reverse DOM reading order
<Flex direction="row-reverse"/>;
// @ts-expect-error arbitrary CSS functions are not admitted
<Box inlineSize="calc(100% + 1px)"/>;
// @ts-expect-error named breakpoints are closed
const bad:LayoutProps={padding:{initial:1,tablet:2}};void bad;
