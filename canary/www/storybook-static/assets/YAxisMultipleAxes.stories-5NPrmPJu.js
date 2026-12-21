import{R as t}from"./iframe-CJUrZ_AS.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-B1o92mdj.js";import{R as l}from"./zIndexSlice-DapLkUlh.js";import{C as x}from"./ComposedChart-DyBZ6STi.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-DphpW4dO.js";import{L as a}from"./Line-CeHjy0dc.js";import{X as c}from"./XAxis-CBrGbJFr.js";import{T as g}from"./Tooltip-BhFPEpg1.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Bnn7lS7Q.js";import"./get-DkFe6FfX.js";import"./Label-Dot1A4od.js";import"./Text-DFAU42Eg.js";import"./ZIndexLayer-Drdv0erG.js";import"./index-CQN1AuWu.js";import"./index-Bb6SfdH8.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-Byw8v3FN.js";import"./redux-toolkit.esm-B_XmAwBu.js";import"./axisSelectors-Gm3k7wP2.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-CtZAy6Qd.js";import"./tags-1ets24TJ.js";import"./Layer-DC-REsOw.js";import"./types-x_Gid9jH.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-GynorgPN.js";import"./index-DtB3nTpZ.js";import"./index-D8BuFEFa.js";import"./RechartsWrapper-D2Ytsesk.js";import"./index-Doyi1zkt.js";import"./fillDefinitions-Bjx9Sk88.js";import"./CartesianChart-BQnIDakD.js";import"./chartDataContext-DRYP26Gd.js";import"./CategoricalChart-BVYymppw.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-MxEdJsJh.js";import"./Rectangle-B1zc0nKg.js";import"./useAnimationId-C5p4yHd7.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DAI3ALcw.js";import"./tooltipContext-BGfLDB4R.js";import"./ErrorBarContext-DBMUBjnL.js";import"./activeStyles-B-VSuk3X.js";import"./SetGraphicalItem-BmkbNHGD.js";import"./getZIndexFromUnknown-Be-Rgp-N.js";import"./useEffectiveDataKey-BYkaCK75.js";import"./getMaxDotSize-DQUg1AMg.js";import"./Curve-BushbG_g.js";import"./step-BPO4dQUu.js";import"./path-BBMZd4YL.js";import"./ActivePoints-BWBFxFp0.js";import"./Dot-BuDtQFr8.js";import"./Symbols-CpeREEXm.js";import"./symbol-DPmoXa04.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-Qg3W8Kpi.js";import"./Sector-B09MZLvM.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
