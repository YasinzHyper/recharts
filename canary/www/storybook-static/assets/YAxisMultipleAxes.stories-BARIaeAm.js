import{R as t}from"./iframe-CvDmBHyS.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-CaOcjhbR.js";import{R as l}from"./zIndexSlice-CUQROCRO.js";import{C as x}from"./ComposedChart-CV5rhHnj.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-CNfgiDob.js";import{L as a}from"./Line-CrjYdmC8.js";import{X as c}from"./XAxis-Be10NOs0.js";import{T as g}from"./Tooltip-B_V-ctIN.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BZU_H6nw.js";import"./get-DkFe6FfX.js";import"./Label-Bp-jcNo6.js";import"./Text-tDz0iMYQ.js";import"./ZIndexLayer-Ce56ItSB.js";import"./index-C_t_BTcw.js";import"./index-CS1G-Mim.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-iAKJ6Is9.js";import"./redux-toolkit.esm-CSCY67eT.js";import"./axisSelectors-i7XtUELk.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-DuEiJkeh.js";import"./tags-1ets24TJ.js";import"./Layer-DxSk2YT6.js";import"./types-eIKn5izM.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CcwGndCc.js";import"./index-CHIvkbRl.js";import"./index-DnnjE1PB.js";import"./RechartsWrapper-Co3BMENt.js";import"./index-A8xoMj0s.js";import"./fillDefinitions-DuViDaRq.js";import"./CartesianChart-D_BuogQQ.js";import"./chartDataContext-B4D4Ld85.js";import"./CategoricalChart-CBNkZzAa.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-D9x6SlPw.js";import"./Rectangle-DhsuLkIi.js";import"./useAnimationId-DEVIVhdk.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DnFiyyLO.js";import"./tooltipContext-DgExDefK.js";import"./ErrorBarContext-CZy7sNHo.js";import"./activeStyles-Cam-BC7k.js";import"./SetGraphicalItem-_jlYFZ8S.js";import"./getZIndexFromUnknown-C3r_7Sz1.js";import"./useEffectiveDataKey-DeIzS53J.js";import"./getRadiusAndStrokeWidthFromDot-CKnnTX00.js";import"./Curve-C106cOHf.js";import"./step-mE0IP6Pw.js";import"./path-BBMZd4YL.js";import"./ActivePoints-BDAXoe29.js";import"./Dot-pZpd5YtL.js";import"./Symbols-Dop2ST4v.js";import"./symbol-C0QGCuyQ.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-cG3TIXeq.js";import"./Sector-DVM4if_6.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
