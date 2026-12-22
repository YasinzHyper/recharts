import{R as t}from"./iframe-BwxvmasO.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-DhmFSBg4.js";import{R as l}from"./zIndexSlice-OeoehqgX.js";import{C as x}from"./ComposedChart-CFAnQ3wF.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-DorLjWTd.js";import{L as a}from"./Line-44SRnMgZ.js";import{X as c}from"./XAxis-BE3XbI2t.js";import{T as g}from"./Tooltip-ZI7qbAxm.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CSLOXKWX.js";import"./get-DkFe6FfX.js";import"./Label-BW4W5TrR.js";import"./Text-BlS1f3Tv.js";import"./ZIndexLayer-CW1pZUa9.js";import"./index-BhDrJ4K3.js";import"./index-BL-z77cI.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DD75-Mzh.js";import"./redux-toolkit.esm-BBiklDFK.js";import"./axisSelectors-BJvmYUuP.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-Cd_oZKbl.js";import"./tags-1ets24TJ.js";import"./Layer-SKlGMdyM.js";import"./types-CYNM6gIW.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DoxxjD6a.js";import"./index-Di7gJeAy.js";import"./index-C3Ung9a5.js";import"./RechartsWrapper-5BbnX7px.js";import"./index-C8uSausM.js";import"./fillDefinitions-Bu4UiI3a.js";import"./CartesianChart-B31uQ8c8.js";import"./chartDataContext-FQ3vTSri.js";import"./CategoricalChart-MgyvOtv8.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CKwCDeMV.js";import"./Rectangle-Biah5BBS.js";import"./useAnimationId-B4wb4ruk.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CRkNUe-Q.js";import"./tooltipContext-D7PXR7vi.js";import"./ErrorBarContext-Aw4ut3Zt.js";import"./activeStyles-SH6DOaRh.js";import"./SetGraphicalItem-CzQzu6b3.js";import"./getZIndexFromUnknown-C_SJZcbL.js";import"./useEffectiveDataKey-DHTNAmJD.js";import"./getMaxDotSize-Cn28czqb.js";import"./Curve-CLQC80wR.js";import"./step-DcuUm-9v.js";import"./path-BBMZd4YL.js";import"./ActivePoints-wocTXdS6.js";import"./Dot-BEz1I-rx.js";import"./Symbols-BdxM18WG.js";import"./symbol-B3mOho1i.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-D9I8g2nM.js";import"./Sector-Bnl9UU-Y.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
