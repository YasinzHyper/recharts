import{R as t}from"./iframe-DRcUkncd.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-BvPih46Z.js";import{R as l}from"./zIndexSlice-BShzCBqg.js";import{C as x}from"./ComposedChart-CtYUCsQy.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-CthXoSRB.js";import{L as a}from"./Line-Q0oPE2Jo.js";import{X as c}from"./XAxis-CJdYvcfm.js";import{T as g}from"./Tooltip-5ZCK4tUz.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BgmRCT6K.js";import"./get-DkFe6FfX.js";import"./Label-BOzhwo0D.js";import"./Text-itgR2C9b.js";import"./ZIndexLayer-oX6iMGGU.js";import"./index-CAOY46Ig.js";import"./index-B912a2xp.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CiisbbZ4.js";import"./redux-toolkit.esm-BMDNL3ca.js";import"./axisSelectors-CmBQXCS7.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-BDoQmuoe.js";import"./tags-1ets24TJ.js";import"./Layer-ot8ZOjgD.js";import"./types-CZOyIKkP.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-Bw0Zpuc_.js";import"./index-BvHbQZxx.js";import"./index-Cr20FFfD.js";import"./RechartsWrapper-CR-RxEpf.js";import"./index-Bg-ogfdO.js";import"./fillDefinitions-CyvSKawG.js";import"./CartesianChart-CfuBxwSO.js";import"./chartDataContext-BClIB1cp.js";import"./CategoricalChart-DMJ2Kzdc.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-nod0SvAu.js";import"./Rectangle-D1DNkS7b.js";import"./useAnimationId-CPyciU8w.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DkdKOV4f.js";import"./tooltipContext-Dr8-cUFs.js";import"./ErrorBarContext-70DxuyTY.js";import"./activeStyles-DsTcyyUA.js";import"./SetGraphicalItem-jbQErgHD.js";import"./getZIndexFromUnknown-Ca0b-g0P.js";import"./useEffectiveDataKey-sgghV0gd.js";import"./getMaxDotSize-CqX6NW8T.js";import"./Curve-q8n8wZf1.js";import"./step-CSCVNzyc.js";import"./path-BBMZd4YL.js";import"./ActivePoints-CTFuvJmj.js";import"./Dot-DR_rUYuN.js";import"./Symbols-BYsGHQEm.js";import"./symbol-B6RD6gZw.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-CW0LkCc4.js";import"./Sector-C0W0MeBM.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
