import{R as t}from"./iframe-CcEePqSu.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-CRh5SOhM.js";import{R as l}from"./zIndexSlice-C_VyNKnN.js";import{C as x}from"./ComposedChart-CL8erpEq.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar--YjzCR9M.js";import{L as a}from"./Line-D9EMeGmR.js";import{X as c}from"./XAxis-rRwyNQ8k.js";import{T as g}from"./Tooltip-B7ZzRSei.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-COkVuhRE.js";import"./get-DkFe6FfX.js";import"./Label-BZlam6tx.js";import"./Text-BjZ7LmdH.js";import"./ZIndexLayer-G45q-AMU.js";import"./index-AuIt7XIe.js";import"./index-Ba1c99Yz.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-jJ0ntdA2.js";import"./redux-toolkit.esm-B2RNezjQ.js";import"./axisSelectors-WKPhvu9q.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-CX90X9l2.js";import"./tags-1ets24TJ.js";import"./Layer-BigZplfN.js";import"./types-CgWUSjcX.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-VcgoBlkJ.js";import"./index-sXFhK9tK.js";import"./index-CNpne7Tv.js";import"./RechartsWrapper-C2szdA75.js";import"./index-COuUats9.js";import"./fillDefinitions-BWz_jbDo.js";import"./CartesianChart-Dmso4iTL.js";import"./chartDataContext-D8I0Tk-b.js";import"./CategoricalChart-BQ-hdDnw.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-B5E4zvyw.js";import"./Rectangle-efZFkjy9.js";import"./useAnimationId-C_ZrBJD8.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BAZzAa_Y.js";import"./tooltipContext-DJt7Ne7q.js";import"./ErrorBarContext-Bi8E75tF.js";import"./activeStyles-BKTY356W.js";import"./SetGraphicalItem-BdRXsTk4.js";import"./getZIndexFromUnknown-C7_ZnMHJ.js";import"./useEffectiveDataKey-DZ7371m0.js";import"./getRadiusAndStrokeWidthFromDot-C6L9i0yP.js";import"./Curve-C2A1lTYK.js";import"./step-DEGkgwe2.js";import"./path-BBMZd4YL.js";import"./ActivePoints-DbH3Rica.js";import"./Dot-DOSUnbT6.js";import"./Symbols-D3qmmJ5p.js";import"./symbol-DB4szznS.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-DJjkLJkU.js";import"./Sector-kao3LMu7.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Kt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
  render: (args: Args) => {
    return <article style={{
      display: 'flex',
      flexDirection: 'column'
    }}>
        <div style={{
        width: '100%'
      }}>
          <ResponsiveContainer width="100%" height={500}>
            <ComposedChart data={pageData}>
              <Bar dataKey="pv" fill="red" yAxisId="right" />
              <Bar dataKey="uv" fill="red" yAxisId="right-mirror" />
              <Line dataKey="amt" fill="green" yAxisId="left" />
              <Line dataKey="amt" fill="green" yAxisId="left-mirror" />

              <XAxis padding={{
              left: 50,
              right: 50
            }} dataKey="name" scale="band" />
              <YAxis {...args} yAxisId="left" orientation="left" domain={['dataMin-20', 'dataMax']} />
              <YAxis {...args} yAxisId="left-mirror" orientation="left" mirror tickCount={8} />
              <YAxis {...args} yAxisId="right" orientation="right" domain={['dataMin-20', 'dataMax']} />
              <YAxis {...args} yAxisId="right-mirror" orientation="right" mirror tickCount={20} />

              <Tooltip />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
        <h4>
          {\`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element\`}
        </h4>
      </article>;
  },
  args: getStoryArgsFromArgsTypesObject(YAxisArgs)
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Kt as __namedExportsOrder,vt as default};
