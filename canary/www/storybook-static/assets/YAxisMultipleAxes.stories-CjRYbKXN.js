import{R as t}from"./iframe-BOWF0YJd.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-D7DkaRO6.js";import{R as l}from"./zIndexSlice-y3g5f3kP.js";import{C as x}from"./ComposedChart-DmedlcRN.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-Dw0n7-Ta.js";import{L as a}from"./Line-igghPH96.js";import{X as c}from"./XAxis-CBxXntdJ.js";import{T as g}from"./Tooltip-D9_6rg8W.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D2Vdjeip.js";import"./get-DkFe6FfX.js";import"./Label-tS2MBVpr.js";import"./Text-aBRNBg1Q.js";import"./ZIndexLayer-BN9L0sE4.js";import"./index-BIhZcRKB.js";import"./index-BDYuYbct.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BX4sx54e.js";import"./redux-toolkit.esm-DGA4yTjQ.js";import"./axisSelectors-BgnBlLNO.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-BTNmCJ1E.js";import"./tags-1ets24TJ.js";import"./Layer-LnomMGR9.js";import"./types-CEgTdpw8.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-B1Tb4SIL.js";import"./index-RkPTJOgE.js";import"./index-C175IBuv.js";import"./RechartsWrapper-6OaautvT.js";import"./index-BWW7EHU0.js";import"./fillDefinitions-BO6wOpcv.js";import"./CartesianChart-BiQ3ssiu.js";import"./chartDataContext-elxmOV5B.js";import"./CategoricalChart-BnVP_vL5.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-HikRwyqg.js";import"./Rectangle-BjFXE91N.js";import"./useAnimationId-C9Ks0zT5.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DyrHiXed.js";import"./tooltipContext-ds9Nd08J.js";import"./ErrorBarContext-DkftwZ5q.js";import"./activeStyles-DXXivFru.js";import"./SetGraphicalItem-BuyJadcn.js";import"./getZIndexFromUnknown-D0NA9-wG.js";import"./useEffectiveDataKey-H6PRqwre.js";import"./getMaxDotSize-CBX_XT7e.js";import"./Curve-tuA8FQs9.js";import"./step-Cdc-Nq6U.js";import"./path-BBMZd4YL.js";import"./ActivePoints-Ddpggc0-.js";import"./Dot-bLyAdmST.js";import"./Symbols-w2TJPALi.js";import"./symbol-bp7fGYh9.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-CsL1eSGT.js";import"./Sector-B1j23XbQ.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
