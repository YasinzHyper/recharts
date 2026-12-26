import{R as t}from"./iframe-odmyyXkA.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-DAncBXX1.js";import{R as l}from"./zIndexSlice-BGa8c8vQ.js";import{C as x}from"./ComposedChart-Dr99tKxn.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-BwUUf2sw.js";import{L as a}from"./Line-DCNk5b7S.js";import{X as c}from"./XAxis-D_LE9NXN.js";import{T as g}from"./Tooltip-4ZDCGCV-.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CsCwOl3m.js";import"./get-DkFe6FfX.js";import"./Label-C8MMZqPe.js";import"./Text-CbgNmpzC.js";import"./ZIndexLayer-C7wkb09F.js";import"./index-1srybQT4.js";import"./index-CE3gbA1c.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-D_0Zh59T.js";import"./redux-toolkit.esm-st-VCmV0.js";import"./axisSelectors-BY4MbHx5.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-CEngS970.js";import"./tags-1ets24TJ.js";import"./Layer-D4HU0Mm8.js";import"./types-BWkqFJhF.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-OIAyQ9vH.js";import"./index-CpFVam3b.js";import"./index-DDfaQcMU.js";import"./RechartsWrapper-Dmh6BkgP.js";import"./index-BtLC2Azz.js";import"./fillDefinitions-9eGEexlI.js";import"./CartesianChart-Ba8IT4Dv.js";import"./chartDataContext-Cy2OAzCj.js";import"./CategoricalChart-DSzJhKcE.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-DVKBAOX2.js";import"./Rectangle-dI_cn6CZ.js";import"./useAnimationId-Cy7FBVNL.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-Bkbgwws1.js";import"./tooltipContext-BbtBtrek.js";import"./ErrorBarContext-D8_s2xPV.js";import"./activeStyles-g7XLZhTA.js";import"./SetGraphicalItem-lzHK9JP1.js";import"./getZIndexFromUnknown-Dy-FpzPg.js";import"./useEffectiveDataKey-CE1KTdm2.js";import"./zoomAnimationRegistry-Da7qaJ5-.js";import"./Curve-D5pazv03.js";import"./step-BokTqpjW.js";import"./path-BBMZd4YL.js";import"./ActivePoints-7mqZlHJa.js";import"./Dot-DEy31QRt.js";import"./Symbols-G-3qTQ2p.js";import"./symbol-BUtRgYTK.js";import"./useIsDotOffScreen-C_U4rsSA.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-DQqKSN54.js";import"./Sector-fQiwfjAc.js";const Mt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Rt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Rt as __namedExportsOrder,Mt as default};
