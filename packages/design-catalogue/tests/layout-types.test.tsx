import { DesignProvider, GridItem, Grid, PageContainer } from "../index.js";
const valid = <DesignProvider design="design-one"><PageContainer width="wide" placement="start"><Grid composition="two"><GridItem span={1}/><GridItem span={24}/></Grid></PageContainer></DesignProvider>;
// @ts-expect-error: span cannot be zero.
const zero = <GridItem span={0}/>;
// @ts-expect-error: span cannot exceed the 24-track contract.
const tooWide = <GridItem span={25}/>;
// @ts-expect-error: fractional spans are not part of the API.
const fractional = <GridItem span={1.5}/>;
// @ts-expect-error: unknown design IDs must be rejected by generated types.
const design = <DesignProvider design="other"/>;
// @ts-expect-error: width selects a named contract, not arbitrary values.
const width = <PageContainer width="1000px"/>;
// @ts-expect-error: unsupported compositions cannot silently change structure.
const composition = <Grid composition="five"/>;
// @ts-expect-error: visual token overrides are not public component props.
const rawStyle = <PageContainer style={{padding:99}}/>;
void [valid, zero, tooWide, fractional, design, width, composition, rawStyle];

