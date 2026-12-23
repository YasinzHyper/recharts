import{R as t}from"./iframe-BADTjrO6.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-Bclia50e.js";import{R as l}from"./zIndexSlice-CPiOKq-N.js";import{C as x}from"./ComposedChart-DWOSokch.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-CM2P9DEl.js";import{L as a}from"./Line-ng0SjHdB.js";import{X as c}from"./XAxis-Ug1Gu1Tv.js";import{T as g}from"./Tooltip-COsiPakY.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CZc5HTAf.js";import"./get-DkFe6FfX.js";import"./Label-Doa3Qv7i.js";import"./Text-BeWcyGST.js";import"./ZIndexLayer-cuZCKxvW.js";import"./index-srnElMDp.js";import"./index-BtcxZCjZ.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CkiknROv.js";import"./redux-toolkit.esm-DMJoMsxW.js";import"./axisSelectors-CHkkIZOV.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-BF_ypdtr.js";import"./tags-1ets24TJ.js";import"./Layer-nlwBpTGL.js";import"./types-wbeP-xPP.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BPYiHfbF.js";import"./index-cyC5eL7a.js";import"./index-CuApq7Ie.js";import"./RechartsWrapper-CUxzR_sj.js";import"./index-CuV2IPFj.js";import"./fillDefinitions-Cg5HP0hC.js";import"./CartesianChart-BZyso7NK.js";import"./chartDataContext-C4BN1yTi.js";import"./CategoricalChart-DUys6FP2.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-Czv8DSI7.js";import"./Rectangle-C9Lo8aMc.js";import"./useAnimationId-BTKXb1ri.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-dFdpjbvn.js";import"./tooltipContext-CM9Ff3dn.js";import"./ErrorBarContext-xX7-RXTH.js";import"./activeStyles-B9yLvQHp.js";import"./SetGraphicalItem-mSQI8vKo.js";import"./getZIndexFromUnknown-DWZplfnN.js";import"./useEffectiveDataKey-DcO0K8xH.js";import"./useIsDotOffScreen-B9LHL5b-.js";import"./Curve-D8RPEYbs.js";import"./step-G8-NEw4c.js";import"./path-BBMZd4YL.js";import"./ActivePoints-LeSq6k1P.js";import"./Dot-BFO-TbN_.js";import"./Symbols-BsFJgbfv.js";import"./symbol-DtF1zCez.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-BEh_GSTv.js";import"./Sector-Cd7WbikE.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
