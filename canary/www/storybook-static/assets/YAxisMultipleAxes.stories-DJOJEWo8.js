import{R as t}from"./iframe-CjJvU47v.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-B0ocN2TH.js";import{R as l}from"./zIndexSlice-2xiPimMt.js";import{C as x}from"./ComposedChart-DJWyFNH6.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-CtV9T0ZN.js";import{L as a}from"./Line-IuXsXSof.js";import{X as c}from"./XAxis-DWRlHZ97.js";import{T as g}from"./Tooltip-CILmvcD-.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BkfJrHUf.js";import"./get-DkFe6FfX.js";import"./Label-COFh-XYn.js";import"./Text-DbBydsH3.js";import"./ZIndexLayer-B_j6ouwU.js";import"./index-Df8t_Isu.js";import"./index-BM1Kdwhg.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-Detbr-sy.js";import"./redux-toolkit.esm-OsGFyRNn.js";import"./zoomAnimationRegistry-vDOc2be2.js";import"./renderedTicksSlice-BsrMKgb5.js";import"./index-CEMSnDC_.js";import"./index-Dwlk1Iiz.js";import"./axisSelectors-Cp__Wzs4.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-DFDXhxxZ.js";import"./tags-1ets24TJ.js";import"./Layer-CESv7OIc.js";import"./types-CPm3eBXZ.js";import"./getTicks-CPkAROQ1.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-ChXKQFoS.js";import"./index-BgUqIq5B.js";import"./fillDefinitions-FcKfBuCs.js";import"./CartesianChart-DCvOmsGn.js";import"./chartDataContext-ijZG1aSu.js";import"./CategoricalChart-CtWD8LDk.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-C3K48y4f.js";import"./Rectangle--1ejr8mR.js";import"./useAnimationId-D7yx4k1v.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DBnPyaNk.js";import"./tooltipContext-BnGHKxdA.js";import"./ErrorBarContext-E5N_CyOS.js";import"./activeRowSelectors-3a4ypSnz.js";import"./activeStyles-HFcTHuUE.js";import"./SetGraphicalItem-C2toU33M.js";import"./getZIndexFromUnknown-B5bXe5GG.js";import"./useEffectiveDataKey-D60xzewK.js";import"./Curve-CoxOw1fg.js";import"./step-CABr1Ukq.js";import"./path-BBMZd4YL.js";import"./ActivePoints-C5HS_qBX.js";import"./Dot-CJPYZA_J.js";import"./Symbols-D6kI3ebu.js";import"./symbol-BzPK1OVM.js";import"./useIsDotOffScreen-CIK7ipsJ.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-Cd5XmHGr.js";import"./Sector-Bu8W76Xp.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Tt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Tt as __namedExportsOrder,Lt as default};
